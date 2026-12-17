import ComponentPo from './component.po';

export default class YamlEditorPo extends ComponentPo {
  input(string: string | undefined) {
    if (string) {
      // CodeMirror 6: typing re-applies auto-indent on every newline and corrupts nested YAML,
      // so replace the content with a paste event, which inserts the text verbatim
      this.self()
          .find('.cm-content')
          .first()
          .click()
          .type('{selectall}{backspace}')
          .then(($content) => {
            const win = $content[0].ownerDocument.defaultView as Window & typeof globalThis;
            const data = new win.DataTransfer();
            data.setData('text/plain', string);
            $content[0].dispatchEvent(new win.ClipboardEvent('paste', {
              clipboardData: data,
              bubbles: true,
              cancelable: true,
            }));
          })
    }

    return
  }
}
