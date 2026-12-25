import { helper } from '@ember/component/helper';
import config from 'site-aiki3/config/environment';

export default helper(function rootURL() {
  return config.rootURL;
});
