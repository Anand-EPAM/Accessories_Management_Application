import '@servicenow/sdk/global';
import { UiPage } from '@servicenow/sdk/core';
import accessoriesPage from '../../client/index.html';

export const accessories_dashboard = UiPage({
  $id: Now.ID['accessories-dashboard'],
  endpoint: 'x_epams_accessorie_dashboard.do',
  html: accessoriesPage,
  direct: true
});