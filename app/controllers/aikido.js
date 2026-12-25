import Controller from '@ember/controller';
import { A } from '@ember/array';
import { tracked } from '@glimmer/tracking';
import definitions from 'site-aiki3/data/aikido-definitions';

export default class AikidoController extends Controller {
  @tracked currentTab = 'A';

  definitions = A(definitions);

  get tabs() {
    return [...new Set(this.definitions.map((def) => def.title.charAt(0)))]
      .sort()
      .map((title) => {
        let definitions = this.definitions.filter(
          (def) => def.title.charAt(0) === title,
        );
        return { title, definitions };
      });
  }
}
