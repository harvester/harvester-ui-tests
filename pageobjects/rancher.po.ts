import type { CypressChainable } from '@/utils/po.types';
import { Constants, productText } from '../constants/constants';
import SettingsPagePo from "@/pageobjects/settings.po";
import LabeledInputPo from '@/utils/components/labeled-input.po';
import LabeledSelectPo from '@/utils/components/labeled-select.po';
import RadioButtonPo from '@/utils/components/radio-button.po'
import { List } from 'cypress/types/lodash';


const constants = new Constants();
const settings = new SettingsPagePo();

interface ValueInterface {
    namespace?: string,
    name: string,
    description?: string,
    url?: string,
    size?: string,
    path?: string,
    labels?: any,
    harvester: string,
    cloud_credential: string,
    rke2_cluster_name: string,
}



export class rancherPage {

    private login_page_usernameInput = '[data-testid="local-login-username"]';
    private login_page_passwordInput = '[data-testid="local-login-password"]';
    private login_page_loginButton = '[data-testid="login-submit"]';
    private main_page_title = '.title';
    private dashboardURL = 'dashboard/home';

    private boostrap_page_welcome = '[data-testid="first-login-message"]';
    private boostrap_page_boostrapPWInput = 'input';
    private boostrap_page_boostrapPWSubmit = '#submit > span';
    private boostrap_page_radioSelectPW = ':nth-child(2) > .radio-container';
    private boostrap_page_newPWInput = ':nth-child(5) > .password > .labeled-input > input';
    private boostrap_page_newPWRepeat = '[style=""] > .labeled-input > input';
    // private boostrap_page_checkAgreeEULA = '#checkbox-eula > .checkbox-container > .checkbox-custom';
    private boostrap_page_checkAgreeEULA = '[data-testid="setup-agreement"] > .checkbox-container > .checkbox-custom';
    // private boostrap_page_confirmLogin = '.btn > span';
    private boostrap_page_confirmLogin = 'button[data-testid="setup-submit"]';
    private home_page_mainMenu = '.menu';
    private home_page_virtualManagement = ':nth-child(7) > .option > div';

    private virtual_page_importButton = '.actions > .btn';
    private virtual_page_clusterName = ':nth-child(1) > .labeled-input > input';
    private virtual_page_createCluster = '.cru-resource-footer > div > .role-primary';

    private local_apps_git_repository_card = '[data-testid="item-card-git-repo"]';
    private local_apps_repo_name = '[data-testid="name-ns-description-name"]';
    private local_apps_repo_url = '[data-testid="clusterrepo-git-repo-input"]';
    private local_apps_repo_branch = '[data-testid="clusterrepo-git-branch-input"]';
    private local_apps_repo_create = '[data-testid="action-button-async-button"]';

    private extension_card_harvester = '[data-testid="item-card-cluster/harvester/harvester"]';
    private extension_card_menu_button = '[data-testid="item-card-header-action-menu"]';
    private extension_dropdown_menu_install = 'div[dropdown-menu-item]';
    private extension_card_harvester_install = '[data-testid="extension-card-install-btn-harvester"]';
    private install_harvester_extensionButton = '[data-testid="install-ext-modal-install-btn"]';
    private extension_reloadButton = '[data-testid="extension-reload-banner-reload-btn"]';

    private extension_installed_tab = '[data-testid="installed"]';
    private extension_available_tab = '[data-testid="available"]';
    private extension_installed_card_harvester = '[data-testid="item-card-cluster/harvester/harvester"]';
    private extension_installed_card_harvester_213 = '[data-testid="item-card-cluster/harvester/harvester"]';
    private extension_card_harvester_uninstall = '[data-testid="extension-card-uninstall-btn-harvester"]';

    private cloudCredential_page_createButton = '.actions > .btn';
    private cloudCredential_page_harvester = '.subtypes-container > :nth-child(5)';
    private cloudCredential_page_clusterName = 'input[placeholder="A unique name"]';
    private cloudCredential_page_confirmCreate = 'button[class="btn role-primary"]';

    private clusterManagement_page_create = '[href="/dashboard/c/local/manager/provisioning.cattle.io.cluster/create"]';
    private clusterManagement_rke_selector = '.slider';
    private clusterLink = '.cluster-link a';

    private clusterCreation_page_harvester = ':nth-child(4) > .name';

    private rke2Creation_page_clusterName = 'input[placeholder="A unique name for the cluster"]';
    private rke2Creation_page_cpus = '[provider="harvester"] > :nth-child(1) > :nth-child(1) > :nth-child(1) > .labeled-input > input';
    private rke2Creation_page_memory = '[provider="harvester"] > :nth-child(1) > :nth-child(1) > :nth-child(2) > .labeled-input > input';
    private rke2Creation_page_disk = ':nth-child(1) > :nth-child(2) > :nth-child(1) > .labeled-input > input';
    private rke2Creation_page_namespaceCombo = '#vs6__combobox';
    private rke2Creation_page_namespaceOption = '#vs6__option-1';
    private rke2Creation_page_imageCombo = '#vs7__combobox';
    private rke2Creation_page_imageOption = '#vs7__option-0';
    private rke2Creation_page_networkNameCombo = '#vs8__combobox';
    private rke2Creation_page_networkNameOption = '#vs8__option-0';
    private rke2Creation_page_ssh_user = 'input[placeholder="e.g. ubuntu"]';
    private rke2Creation_page_showAdvanced = '.advanced > .hand';
    private rke2Creation_page_userDataInput = ':nth-child(4) > .yaml-editor > .code-mirror > .vue-codemirror > .CodeMirror > .CodeMirror-scroll > .CodeMirror-sizer > [style="position: relative; top: 0px;"] > .CodeMirror-lines > [style="position: relative; outline: none;"] > .CodeMirror-code > [style="position: relative;"] > .CodeMirror-line';

    private rke2Creation_page_k8sCombo = '#vs1__combobox';
    private rke2Creation_page_k8s_rke2Latest = '#vs1__option-1';
    private rke2Creation_page_k8s_rke2Stable = '#vs1__option-2';

    private rke2Creation_page_k8s_k3sLatest = '#vs1__option-4';
    private rke2Creation_page_k8s_k3sStable = '#vs1__option-5';

    private rke2Creation_page_createButton = '.cru-resource-footer > div > .role-primary';

    // Rancher v2.16+ replaced .input-sm with a contenteditable query box
    private search: string = '.input-sm, [data-testid="table-views-query"]';

    private check_cluster_item = '.row-check';
    private delete_cluster_button = '#promptRemove';
    private confirm_delete_string = '#confirm';
    private confirm_delete_button = '.bg-error';

    // public registration_URL;

    /**
     * First time login using vagrant 
     */
    //  public firstTimeLogin_vagrant() {
    //         cy.exec('cd $VAGRANT_PATH && vagrant ssh rancher_box -c "docker ps --format {{.ID}} | xargs docker logs 2>&1 | grep \'Bootstrap Password:\' | sed \'s/.*Password: //\'"', { env: { VAGRANT_PATH: constants.vagrant_pxe_path} }).then((result) => {
    //             
    //         })

    // }

    /**
    * To check whether the Harvester is first time to login.
    * @returns the boolean value to identify is first time login or not.
    */
    public static isFirstTimeLogin(): Promise<boolean> {
        return new Promise((resolve, reject) => {
            // Use a regex to match both /setting? and /settings? URLs
            const settingsUrlRegex = /\/v1\/management\.cattle\.io\.settings?\?(?:.*&)?exclude=metadata\.managedFields/;

            cy.intercept('GET', settingsUrlRegex).as('getFirstLogin')
                .visit("/")
                .wait('@getFirstLogin').then(login => {
                    const data: any[] = login.response?.body.data;
                    const firstLogin = data.find(v => v?.id === "first-login");
                    resolve(firstLogin.value === 'true');
                })
                .end();
        });
    }

    public getServerVersion(): Promise<string> {
        return new Promise((resolve, reject) => {
            const serverVersionUrl = '/rancherversion';

            cy.intercept('GET', serverVersionUrl).as('getServerVersion')
                .visit("/")
                .wait('@getServerVersion').then(res => {
                    const responsebody = res.response?.body;
                    resolve(responsebody as string);
                })
                .end();
        });

    }

    /**
     * First time login using ssh 
     */
    public firstTimeLogin() {
        cy.get(this.boostrap_page_boostrapPWInput).type(Cypress.env('rancherBootstrapPassword')).log('Input bootstrap secret');
        cy.get(this.boostrap_page_boostrapPWSubmit).click();

        //   // cy.log('Select a specific password to use')
        //   cy.get(this.boostrap_page_radioSelectPW).click().log('Select a specific password to use');

        //   // cy.log('Input new password')
        //   cy.get(this.boostrap_page_newPWInput).type(constants.rancher_password).log('Input new password');
        //   // cy.log('Confirm password again')
        //   cy.get(this.boostrap_page_newPWRepeat).type(constants.rancher_password).log('Confirm password again');

        // cy.log('Agree EULA')
        cy.get(this.boostrap_page_checkAgreeEULA).click().log('Agree EULA');

        cy.get(this.boostrap_page_confirmLogin).click().log('Continue to access rancher');

        cy.url().should('include', 'dashboard/home').log('Login Success');
    }

    /**
     * Rancher login page: Input username and password -> submit 
     */
    public login() {
        cy.get(this.login_page_usernameInput).type(constants.rancher_user).log('Input username');
        cy.get(this.login_page_passwordInput).type(constants.rancher_password).log('Input password');
        cy.get(this.login_page_loginButton).click().log('Login with local user');
    }

    /**
    * Check the rancher landing page is first time login or not
    */
    public rancherLogin() {

        cy.visit('/')

        this.login()

        this.validateLogin()
    }

    /**
    * Validate correctly login to Rancher dashboard page
    */
    public validateLogin() {
        cy.get(this.main_page_title, { timeout: constants.timeout.maxTimeout })
        cy.url().should('contain', constants.rancher_dashboardPage);
    }

    public visit_globalSettings() {
        cy.visit(constants.rancher_settingPage);
    }

    public visit_virtualizationManagement() {
        cy.visit(constants.rancher_virtualizationManagement);
    }

    public visit_local_cluster_repositories() {
        cy.visit(constants.rancher_apps_repositories);
    }

    public visit_available_extensions() {
        cy.visit(constants.rancher_available_extensions);
    }

    public open_virtualizationDashboard() {
        cy.visit(constants.rancher_virtualizationManagement).then(() => {
            cy.log('visit virtualizationManagement');
        });
        cy.get(this.clusterLink).click().then(() => {
            cy.log('Open virtualization dashboard');
        });
    }

    public visit_clusterManagement() {
        cy.visit(constants.rancher_clusterManagmentPage);
    }

    public visit_cloudCredential() {
        cy.visit(constants.rancher_cloudCredentialPage);
    }

    public visit_nodeTemplate() {
        cy.visit(constants.rancher_nodeTamplatePage);
    }

    public click_git_repository_card() {
        cy.get(this.local_apps_git_repository_card).click();
    }

    public add_local_cluster_repo(Repo_name: string, Repo_url: string, Repo_branch: string) {
        // Visit the local cluster repository page
        cy.visit(constants.rancher_apps_repositories + '/create');
        cy.get(this.local_apps_repo_name).should('be.visible');
        // Rancher v2.16+ shows a "Welcome to Rancher Community" modal that blocks the form
        cy.get('body').then($body => {
            if ($body.text().includes('Welcome to Rancher Community')) {
                cy.contains('button', /^\s*Close\s*$/).click();
            }
        });
        cy.get(this.local_apps_repo_name).type(Repo_name);
        // Select the Git repository option (For Rancher v2.14.0 after)
        this.click_git_repository_card();
        // Input Git Repo URL and Branch to create the repository
        cy.get(this.local_apps_repo_url).type(Repo_url);
        cy.get(this.local_apps_repo_branch).type(Repo_branch);
        cy.get(this.local_apps_repo_create).click();
        cy.wait(5000);
    }

    /**
     * Reloads the Available page every `intervalMs` until the Harvester extension card renders,
     * giving up after `maxAttempts` reloads (default: 300s total at 10s intervals).
     * Waits BEFORE checking so a just-reloaded page has time to fetch/render the card.
     */
    private waitForHarvesterCardWithReload(attempt: number = 0, maxAttempts: number = 30, intervalMs: number = 10000) {
        cy.wait(intervalMs);

        cy.get('body').then($body => {
            const cardCount = $body.find(this.extension_card_harvester).length;

            cy.log(`extension_card_harvester (${this.extension_card_harvester}) match count: ${cardCount}`);

            if (cardCount > 0) {
                return;
            }

            if (attempt >= maxAttempts) {
                throw new Error(`Harvester extension card did not appear after ${(maxAttempts * intervalMs) / 1000} seconds`);
            }

            cy.log(`Harvester extension card not found, reloading page (attempt ${attempt + 1}/${maxAttempts})`);
            cy.reload();
            this.waitForHarvesterCardWithReload(attempt + 1, maxAttempts, intervalMs);
        });
    }

    public install_harvester_ui_extension(version: string, rancherVersion: string) {
        // Visit the Extension -> Available page
        this.visit_available_extensions();

        // Add periodically reload to ensure Harvester extension card to appear
        this.waitForHarvesterCardWithReload();

        // Parse minor version to determine which UI flow to use (v2.13+ uses dropdown menu)
        const minorVersion = parseInt(rancherVersion.replace(/^v/, '').split('.')[1], 10);
        const isNewUI = minorVersion >= 13;

        // Check Rancher version to determine which UI flow to use
        if (isNewUI) {
            // Rancher v2.13+ uses dropdown menu for install
            cy.log(`Using Rancher v2.13+ UI flow (detected: ${rancherVersion})`);
            cy.wait(15000); // Wait for 15 second to ensure the repository is ready
            cy.reload();
            // Click the 3-dot menu button on the Harvester extension card
            cy.get(this.extension_card_menu_button).click();
            // Click the Install option from the dropdown menu
            cy.get(this.extension_dropdown_menu_install).contains('Install').click();
        } else {
            // Rancher < v2.13 uses direct install button
            cy.log(`Using Rancher < v2.13 UI flow (detected: ${rancherVersion})`);
            cy.get(this.extension_card_harvester_install).click();
        }

        // Common steps for both versions
        // Search and select the version from the dropdown menu list
        const versionSelect = new LabeledSelectPo('[data-testid="install-ext-modal-select-version"]');
        versionSelect.select({ option: version, selector: '.vs__dropdown-menu' });
        // Click the Install button to install the Harvester extension
        cy.get(this.install_harvester_extensionButton).click();
        // Check every 5 seconds (up to 180 seconds) for the reload banner, otherwise reload the page directly
        const checkReloadButton = (remainingChecks: number) => {
            cy.get('body').then($body => {
                if ($body.find(this.extension_reloadButton).length > 0) {
                    cy.get(this.extension_reloadButton).click();
                } else if (remainingChecks > 0) {
                    cy.wait(5000);
                    checkReloadButton(remainingChecks - 1);
                } else {
                    cy.log('Reload banner not found after 180 seconds, reloading the page');
                    cy.reload();
                }
            });
        };
        checkReloadButton(36);

        if (isNewUI) {
            // Switch to Installed tab
            cy.get(this.extension_installed_tab).click();
            // Ensure the Harvester extension card exists
            cy.get(this.extension_installed_card_harvester_213).should('exist', { timeout: constants.timeout.timeout });
        } else {
            // Ensure the Harvester extension card exists
            cy.get(this.extension_installed_card_harvester).should('exist', { timeout: constants.timeout.timeout });
        }
    }

    public importHarvester() {
        cy.visit('/home')
        // cy.get(this.home_page_mainMenu).click();
        // cy.get(this.home_page_virtualManagement).should('contain', 'Virtualization Management').click();
        cy.visit(constants.virtualManagePage)
        cy.get(this.virtual_page_importButton).should('contain', 'Import Existing').click();
        cy.get(this.virtual_page_clusterName).type('harvester')
        cy.get(this.virtual_page_createCluster).should('contain', 'Create').click();
        cy.visit(constants.virtualManagePage + '/create#memberRoles');

        cy.contains(constants.rancherUrl, { timeout: constants.timeout.timeout });

        return cy.get('.copy', { timeout: constants.timeout.timeout });
    }

    public registerRancher() {

        cy.task('getGlobalVariable').then((globalVar) => {
            const url = (globalVar as string).trim();
            cy.log(url);
            settings.goTo();
            settings.checkIsCurrentPage(false);
            cy.get('#cluster-registration-url').click();
            cy.get('.icon.icon.icon-edit').click();

            cy.get('.labeled-input input[type="text"]').clear({ force: true }).type(url);
            cy.contains('.checkbox-outer-container', 'Insecure Skip TLS Verify')
              .then(($container) => {
                const $checkbox = $container.find('input[type="checkbox"]');

                if (!$checkbox.is(':checked')) {
                  cy.wrap($container).find('.checkbox-custom').click();
                }
              });
        })

        cy.get('.cru-resource-footer > div > .btn').should('contain', 'Save').click();
        // Handle the Tip confirmation dialog that appears after saving
        cy.get('[data-testid="card-actions-slot"]').contains('button', 'OK').click();
    }

    // public checkState(value: ValueInterface, valid: boolean = true) {
    //     cy.get(this.search).type(value.harvester);
    //     // state indicator for status of image upload status e.g. active or uploading
    //     cy.contains(value.harvester).parentsUntil('tbody', 'tr').find('td.col-badge-state-formatter').contains(valid ? 'Active' : 'Pending', { timeout: constants.timeout.provisionTimeout }).should('be.visible');
    // }

    // public selectCluster(value: string) {
    //     const radio = new RadioButtonPo('.vs2__combobox .vs__dropdown-toggle', `:contains("Enabled")`);
    //     radio.input('Enabled');
    //     new LabeledSelectPo('section .labeled-select.hoverable', `:contains("Cluster ")`).select(value)
    // }

    public checkStatus(value: ValueInterface, valid: boolean = true, target: string) {

        let key: keyof ValueInterface;
        for (key in value) {
            if (target == key) {
                cy.log(target);
                // cy.get(this.search).should('be.visible');
                cy.wait(1000).get(this.search).then(($search) => {
                    cy.wrap($search).click().type(value[target]);
                    cy.contains(value[target]).parentsUntil('tbody', 'tr').find('td.col-badge-state-formatter').contains(valid ? 'Active' : 'Pending', { timeout: constants.timeout.provisionTimeout }).should('be.visible');
                });

            } else {
                cy.log('target not found');
            }
        }

    }

    public checkState(target: string, valid: boolean = true) {
        cy.wait(1000).get(this.search).then(($search) => {
            cy.wrap($search).click().type(target);
            // Scope to table rows so the typed text in the query box (Rancher v2.16+) isn't matched
            cy.contains('tbody tr', target).find('td.col-badge-state-formatter').contains(valid ? 'Active' : 'Pending', { timeout: constants.timeout.provisionTimeout }).should('be.visible');
        });
    }

    public checkExists(target: string, valid: boolean = true) {
        cy.wait(1000).get(this.search).clear();

        cy.wait(1000).get(this.search).then(($search) => {
            cy.wrap($search).click().type(target);
            // cy.contains(target).parentsUntil('tbody', 'tr').find('td.col-badge-state-formatter').contains(valid ? 'Active' : 'Removing', { timeout: constants.timeout.provisionTimeout }).should('not.exist');
            cy.contains(target).parentsUntil('tbody', 'tr').should('exist', { timeout: constants.timeout.downloadTimeout });
        });

    }

    public checkNotExists(target: string, valid: boolean = true) {
        cy.wait(1000).get(this.search).clear();

        cy.wait(1000).get(this.search).then(($search) => {
            cy.wrap($search).click().type(target);
            // cy.contains(target).parentsUntil('tbody', 'tr').find('td.col-badge-state-formatter').contains(valid ? 'Active' : 'Removing', { timeout: constants.timeout.provisionTimeout }).should('not.exist');
            cy.contains(target).parentsUntil('tbody', 'tr').should('not.exist', { timeout: constants.timeout.downloadTimeout });
        });

    }

    public createCloudCredential(cloud_credential: string, harvester_cluster_name: string) {

        this.visit_cloudCredential();

        cy.wait(1000).get(this.cloudCredential_page_createButton).click();

        cy.get(this.cloudCredential_page_harvester).should(($el) => expect($el.text()).to.match(productText('{product}'))).click();

        cy.get(this.cloudCredential_page_clusterName).type(cloud_credential);

        cy.get('.vs__search').click().then(($list) => {
            cy.contains(harvester_cluster_name).click();
        })

        cy.get(this.cloudCredential_page_confirmCreate).should('contain', 'Create').click();

        cy.contains(cloud_credential);
    }

    public input_RKE2_Cluster_Content(rke2_cluster_attributes: any) {

        this.visit_clusterManagement();

        cy.get(this.clusterManagement_page_create).click();

        // Set RKE2 checkbox back to default
        cy.get('span[class="label no-select hand active"]').then((el) => {
            let active = el.text();
            console.log('Current activate in: ', active)
            cy.log(active);
            if (active == 'RKE2/K3s') {
                cy.get(this.clusterManagement_rke_selector).click();
            }
        })

        // toggle slide
        cy.wait(1000).get(this.clusterManagement_rke_selector).click().then((el) => {

            cy.get(this.clusterCreation_page_harvester).should(($el) => expect($el.text()).to.match(productText('{product}'))).click();

            // Input CPUs
            cy.get(this.rke2Creation_page_cpus).clear().type(rke2_cluster_attributes.cpus);

            // Input Memory
            cy.get(this.rke2Creation_page_memory).clear().type(rke2_cluster_attributes.memory);

            // Input Disk
            cy.get(this.rke2Creation_page_disk).clear().type(rke2_cluster_attributes.disk);

            // Select Namespace
            cy.get(this.rke2Creation_page_namespaceCombo).click().then(($list) => {
                cy.get(this.rke2Creation_page_namespaceOption).should('contain', rke2_cluster_attributes.namespace).click();
            })

            // Select Image
            cy.get(this.rke2Creation_page_imageCombo).click().then(($list) => {
                cy.get(this.rke2Creation_page_imageOption).should('contain', rke2_cluster_attributes.image).click();
            })

            // Select Network
            cy.get(this.rke2Creation_page_networkNameCombo).click().then(($list) => {
                cy.get(this.rke2Creation_page_networkNameOption).should('contain', rke2_cluster_attributes.network_name).click();
            })

            // Input SSH user 
            cy.get(this.rke2Creation_page_ssh_user).type(rke2_cluster_attributes.ssh_user);

            // Click Adanced Settings
            cy.get(this.rke2Creation_page_showAdvanced).click();

            // Input User data
            cy.get(this.rke2Creation_page_userDataInput).type(rke2_cluster_attributes.user_data_template, {
                parseSpecialCharSequences: false,
            });

        })

    }

    public provision_RKE2_Cluster(rke2_name: string, rke2_cluster_attributes: any) {

        this.visit_clusterManagement();

        this.input_RKE2_Cluster_Content(rke2_cluster_attributes)

        // Input RKE2 cluster name
        cy.get(this.rke2Creation_page_clusterName).type(rke2_name);

        // Select Kubernetes version
        cy.get(this.rke2Creation_page_k8sCombo).scrollIntoView().click().then(($list) => {
            cy.get(this.rke2Creation_page_k8s_rke2Latest).should('contain', rke2_cluster_attributes.rke2_latest).click();
        })

        cy.get(this.rke2Creation_page_k8sCombo).scrollIntoView().click().then(($list) => {
            cy.get(this.rke2Creation_page_k8s_rke2Stable).should('contain', rke2_cluster_attributes.rke2_stable).click();
        })

        cy.get(this.rke2Creation_page_k8sCombo).scrollIntoView().click().then(($list) => {
            cy.get(this.rke2Creation_page_k8s_rke2Latest).should('contain', rke2_cluster_attributes.rke2_latest).click();
        })

        // cy.get(this.rke2Creation_page_createButton).click()

        // Click the Create button to start provisioning RKE2 cluster 
        cy.get(this.rke2Creation_page_createButton).click().then((el) => {
            cy.wait(3000).visit(constants.rancher_clusterManagmentPage);
        });

        cy.wait(3000).visit(constants.rancher_clusterManagmentPage);
    }


    public provision_K3s_Cluster(k3s_name: string, rke2_cluster_attributes: any) {

        this.input_RKE2_Cluster_Content(rke2_cluster_attributes)

        // Input RKE2 cluster name
        cy.get(this.rke2Creation_page_clusterName).type(k3s_name);

        // Select Kubernetes version
        cy.get(this.rke2Creation_page_k8sCombo).scrollIntoView().click().then(($list) => {
            cy.get(this.rke2Creation_page_k8s_k3sLatest).should('contain', rke2_cluster_attributes.k3s_latest).click();
        })

        // Confirm to create cluster
        // cy.get(this.rke2Creation_page_createButton).click()

        cy.get(this.rke2Creation_page_createButton).click().then((el) => {
            cy.wait(3000).visit(constants.rancher_clusterManagmentPage);
        });

        cy.wait(3000).visit(constants.rancher_clusterManagmentPage);

    }


    public delete_rke2_cluster(rke2_cluster_name: string) {

        cy.get(this.check_cluster_item).eq(1).click();
        cy.log('Check the RKE2 cluster');

        cy.get(this.delete_cluster_button).click();
        cy.log('Check the Delete cluster button');

        cy.get(this.confirm_delete_string).type(rke2_cluster_name);
        cy.log('Enter the RKE2 cluster name to confirm');

        cy.get(this.confirm_delete_button).click();
        cy.log('Click the doulbe confirm delete button');

        this.checkNotExists(rke2_cluster_name);
    }

    public delete_k3s_cluster(k3s_cluster_name: string) {

        cy.get(this.check_cluster_item).eq(0).click();
        cy.log('Check the K3s cluster');

        cy.get(this.delete_cluster_button).click();
        cy.log('Check the Delete cluster button');

        cy.get(this.confirm_delete_string).type(k3s_cluster_name);
        cy.log('Enter the RKE2 cluster name to confirm');

        cy.get(this.confirm_delete_button).click();
        cy.log('Click the doulbe confirm delete button');

        this.checkNotExists(k3s_cluster_name);

    }


    public delete_cloud_credential(cloud_credential: string) {

        cy.get(this.check_cluster_item).eq(0).click();
        cy.log('Check the cloud credential');

        cy.get(this.delete_cluster_button).click();
        cy.log('Click the Delete button');

        cy.get(this.confirm_delete_button).click();
        cy.log('Click the doulbe confirm delete button');

        cy.contains(cloud_credential).should('not.exist', { timeout: constants.timeout.downloadTimeout });

    }

    public delete_imported_harvester_cluster(harvester_cluster_name: string) {

        cy.get(this.check_cluster_item).eq(0).click();
        cy.log('Check the Harvester Cluster');

        cy.get(this.delete_cluster_button).click();
        cy.log('Click the Delete button');

        cy.get(this.confirm_delete_string).type(harvester_cluster_name);
        cy.log('Enter the Harvester cluster name to confirm');

        cy.get(this.confirm_delete_button).click();
        cy.log('Click the doulbe confirm delete button');

        cy.contains(productText('There are no {product} Clusters'));

    }

}
