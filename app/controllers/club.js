import Controller from '@ember/controller';
import { A } from '@ember/array';
import config from 'site-aiki3/config/environment';
import gallery from 'site-aiki3/data/club-gallery';

export default class ClubController extends Controller {
  gallery = A(gallery);
  galleryEnabled = config.APP.galleryEnabled;
}
