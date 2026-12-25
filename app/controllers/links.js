import Controller from '@ember/controller';
import { A } from '@ember/array';
import { linkItems, docs } from 'site-aiki3/data/links';

export default class LinksController extends Controller {
  linkItems = A(linkItems);
  docs = A(docs);
}
