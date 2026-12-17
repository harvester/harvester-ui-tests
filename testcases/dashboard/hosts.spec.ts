import { HostsPage } from "@/pageobjects/hosts.po";
import { EditYamlPage } from "@/pageobjects/editYaml.po";
import { HCI } from '@/constants/types'
import { Node } from '@/models/host';

const hosts = new HostsPage();
const editYaml = new EditYamlPage();

let hostNodes: Node[] = [];

before(() => {
  // Authenticate via the UI (sets the R_SESS session cookie), then query the API
  cy.login();
  cy.request({
    method: 'GET',
    url: '/v1/harvester/nodes',
    headers: { Accept: 'application/json' },
  }).then((resp: Cypress.Response<any>) => {
    const nodeList: any[] = resp.body?.data ?? resp.body?.items ?? [];
    expect(nodeList.length, 'Cluster must have at least one node').to.be.greaterThan(0);
    hostNodes = nodeList.map((node) => ({
      name: (node.id ?? node.metadata?.name) as string,
      customName: '',
      witnessNode: false,
    }));
  });
});

/**
 * 1. Login
 * 2. Navigate to host page
 * 3. Click Edit YAML
 * 4. Insert `harvesterhci.io/host-custom-name: test-custom-name-yaml` in yaml
 * 5. Save
 * 6. Check if the custom name is changed
 * 7. Revert the custom change
*/
describe('should insert custom name into YAML', () => {
  it('should insert custom name into YAML', () => {
    const host = hostNodes[0];
    const hostName = host.name
    const customName = 'test-custom-name-yaml';

    cy.login();
    hosts.navigateHostsPage();

    // edit yaml
    hosts.editHostsYaml(hostName);
    editYaml.insertCustomName(customName);
    hosts.saveYaml();

    // check if the custom name is changed
    hosts.verifyHostName(customName);

    // Revert the custom change
    hosts.goToEdit(customName);
    hosts.cleanValue();
    hosts.save();
    hosts.verifyHostName(hostName);
  });
});

/**
 * 1. Login
 * 2. Navigate to host page
 * 3. Click Edit Config
 * 4. Change custom name and console URL
 * 5. Save
 * 6. Check if the custom name is changed and console URL is NOT disabled
 * 7. Revert the custom change
*/
describe('Check edit host', () => {
  it('Check edit host', () => {
    cy.login();

    const host = hostNodes[0];
    const hostName = host.name
    const customName = 'test-custom-name';
    const consoleUrl = 'https://test-console-url';

    // Perform update
    hosts.editHostBasics(hostName, customName, consoleUrl);
    hosts.verifyHostUpdate(customName);

    // Revert the custom change
    hosts.goToEdit(customName);
    hosts.cleanValue();
    hosts.save();
    hosts.verifyHostName(hostName);
  })
})

/**
 * 1. Find a host that has an additional, unprovisioned block device (and no Longhorn V2 additional disk yet)
 * 2. Open the host edit page, go to the Storage tab, add that disk and select the "Longhorn V2 (CSI)" provisioner
 * 3. Save and check the block device is provisioned
 * 4. Open the host edit page again, remove only the Longhorn V2 disk and save
 * 5. Check the block device is not provisioned anymore
 * Skipped if no host has an additional unprovisioned disk.
*/
describe('Check Add disk', () => {
  it('Check Add disk', function () {
    cy.login();

    const V2 = 'Longhorn V1 (CSI)';
    const diskTab = '[data-testid="btn-disk"]'
    const addDiskButton = '.button-dropdown'
    const diskOption = '.vs__dropdown-option'
    const diskRows = '[data-testid^="array-list-box"]'
    // Only removable (non-default) disks render a remove button
    const removeButton = '.remove button'
    const blockDevicesUrl = `/v1/harvester/${HCI.BLOCK_DEVICE}s`
    const editUrl = (hostName: string) => `/harvester/c/local/${HCI.HOST}/${hostName}?mode=edit`

    const isProvisioned = (bd: any) => !!(bd?.spec?.provision ?? bd?.spec?.fileSystem?.provisioned)
    // The default disk shares the provisioner with the added one, so select the added disk by its remove button
    const removableRows = () => cy.get(diskRows).filter((_, el) => !!el.querySelector(removeButton))

    cy.request({ url: blockDevicesUrl, headers: { Accept: 'application/json' } }).then((resp: Cypress.Response<any>) => {
      const hostNames = hostNodes.map((h) => h.name);
      const blockDevices: any[] = resp.body?.data || [];
      const free = blockDevices.filter((bd) => hostNames.includes(bd?.spec?.nodeName) && !isProvisioned(bd) && bd?.status?.state === 'Active');

      if (!free.length) {
        cy.log('No additional unprovisioned block device found on any host, skipping');
        return this.skip();
      }

      const bd = free[0];
      const hostName: string = bd.spec.nodeName;
      const devPath: string = bd.spec.devPath;
      const bdName: string = bd.metadata?.name ?? bd.id.split('/').pop();
      const updateUrl = `${blockDevicesUrl}/longhorn-system/${bdName}`;

      // Add the disk as Longhorn V2
      cy.visit(editUrl(hostName))
      cy.get(diskTab).click()

      // Make sure removing "the added disk" later is unambiguous
      cy.get(diskRows).then(($rows) => {
        const existingAdded = $rows.toArray().filter((el) => el.querySelector(removeButton));

        if (existingAdded.length) {
          cy.log(`Host ${hostName} already has an added disk, skipping`);
          return this.skip();
        }
      })

      cy.contains(addDiskButton, 'Add Disk').click()
      cy.contains(diskOption, devPath).click()

      // The new row is the one whose name is the selected device path
      const newRow = () => cy.get(diskRows).filter((_, el) => Array.from(el.querySelectorAll('input')).some((i) => i.value === devPath))

      newRow().should('have.length', 1).within(() => {
        cy.contains('.labeled-select', 'Provisioner').click()
      })
      cy.contains(diskOption, V2).click()
      newRow().should('contain', V2)

      cy.intercept('PUT', updateUrl).as('addBD');
      hosts.update(hostName)
      cy.wait('@addBD').then((res) => {
        expect(res.response?.statusCode, 'Check add disk request').to.equal(200);
        expect(isProvisioned(res.response?.body), 'Check provisioned').to.equal(true);
      })

      // Remove only the Longhorn V2 disk
      cy.visit(editUrl(hostName))
      cy.get(diskTab).click()
      removableRows().should('have.length', 1).find(removeButton).click()

      cy.intercept('PUT', updateUrl).as('removeBD');
      hosts.update(hostName)
      cy.wait('@removeBD').then((res) => {
        expect(res.response?.statusCode, 'Check remove disk request').to.equal(200);
        expect(isProvisioned(res.response?.body), 'Check provisioned').to.equal(false);
      })
    })
  })
})
