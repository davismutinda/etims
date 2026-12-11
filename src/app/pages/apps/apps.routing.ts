import { Routes } from '@angular/router';

import { AppPermissionComponent } from './permission/permission.component';
import { AppEmployeeComponent } from './employee/employee.component';
import { AppInvoiceListComponent } from './invoice/invoice-list/invoice-list.component';
import { AppAddInvoiceComponent } from './invoice/add-invoice/add-invoice.component';
import { AppInvoiceViewComponent } from './invoice/invoice-view/invoice-view.component';
import { AppEditInvoiceComponent } from './invoice/edit-invoice/edit-invoice.component';

import { AddEmployeeComponent } from './employee/add-employee/add-employee.component';
import { AddCompanyComponent } from './add-company/add-company.component';
import { BranchsComponent } from './branchs/branchs.component';
import { AddBranchComponent } from './add-branch/add-branch.component';

import { BranchDetailComponent } from './branch-detail/branch-detail.component';
import { RolesComponent } from './roles/roles.component';
import { AddRoleComponent } from './add-role/add-role.component';
import { ProfileComponent } from './profile/profile.component';
import { BranchInsuranceComponent } from './branch-insurance/branch-insurance.component';
import { ItemListComponent } from './items/item-list/item-list.component';
import { AddItemComponent } from './items/add-item/add-item.component';
import { CodeListComponent } from './items/code-list/code-list.component';
import { ClassficationListComponent } from './items/classfication-list/classfication-list.component';
import { AddCustomerComponent } from './customers/add-customer/add-customer.component';
import { SelectCustomerComponent } from './customers/select-customer/select-customer.component';
import { SaveStockComponent } from './items/save-stock/save-stock.component';
import { MasterStockComponent } from './items/master-stock/master-stock.component';
import { StockInformationComponent } from './items/stock-information/stock-information.component';
import { ImportlistComponent } from './imports/importlist/importlist.component';
import { AddPurchaseComponent } from './purchases/add-purchase/add-purchase.component';
import { PurchaselistComponent } from './purchases/purchaselist/purchaselist.component';
import { StockTransferComponent } from './items/stock-transfer/stock-transfer.component';
import { PurchaseDetailComponent } from './purchases/purchase-detail/purchase-detail.component';
import { NoticesComponent } from './notices/notices.component';
import { CompanyComponent } from './company/company.component';

export const AppsRoutes: Routes = [
  {
    path: '',
    children: [
    
      
      {
        path: 'items/add-item',
        component: AddItemComponent,
        data: {
          title: 'Add Item',
          urls: [
            { title: 'Dashboard', url: '/dashboards/dashboard1' },
            { title: 'Add Item' },
          ],
        },
      },
   
      {
        path: 'items/list',
        component: ItemListComponent,
        data: {
          title: 'Item Lists',
          urls: [
            { title: 'Dashboard', url: '/dashboards/dashboard1' },
            { title: 'Item Lists' },
          ],
        },
      },


      {
        path: 'items/code-list',
        component: CodeListComponent,
        data: {
          title: 'Code List',
          urls: [
            { title: 'Dashboard', url: '/dashboards/dashboard1' },
            { title: 'Code List' },
          ],
        },
      },

  
      {
        path: 'customers/add-customer',
        component: AddCustomerComponent,
        data: {
          title: 'Add Customer',
          urls: [
            { title: 'Dashboard', url: '/dashboards/dashboard1' },
            { title: 'Add Customer ' },
          ],
        },
      },

      
      {
        path: 'customers/list',
        component: SelectCustomerComponent,
        data: {
          title: 'Select Customer',
          urls: [
            { title: 'Dashboard', url: '/dashboards/dashboard1' },
            { title: 'Select Customer' },
          ],
        },
      },

      {
        path: 'stock/save',
        component: SaveStockComponent,
        data: {
          title: 'Save Stock',
          urls: [
            { title: 'Dashboard', url: '/dashboards/dashboard1' },
            { title: 'Save Stock' },
          ],
        },
      },

      
      {
        path: 'stock/master-save',
        component: MasterStockComponent,
        data: {
          title: 'Master Stock',
          urls: [
            { title: 'Dashboard', url: '/dashboards/dashboard1' },
            { title: 'Master Stock' },
          ],
        },
      },
      {
        path: 'stock/information',
        component: StockInformationComponent,
        data: {
          title: 'Stock Information',
          urls: [
            { title: 'Dashboard', url: '/dashboards/dashboard1' },
            { title: 'Stock information' },
          ],
        },
      },
      {
        path: 'stock/transfer',
        component: StockTransferComponent,
        data: {
          title: 'Stock Transfer',
          urls: [
            { title: 'Dashboard', url: '/dashboards/dashboard1' },
            { title: 'Stock Transfer' },
          ],
        },
      },

      {
        path: 'items/classfication-list',
        component: ClassficationListComponent,
        data: {
          title: 'Classfication List',
          urls: [
            { title: 'Dashboard', url: '/dashboards/dashboard1' },
            { title: 'Classfication List' },
          ],
        },
      },

      {
        path: 'imports/list',
        component: ImportlistComponent,
        data: {
          title: 'Imports  List',
          urls: [
            { title: 'Dashboard', url: '/dashboards/dashboard1' },
            { title: 'Imports  List' },
          ],
        },
      },

      {
        path: 'purchase/add',
        component: AddPurchaseComponent,
        data: {
          title: 'Send Purchase Information',
          urls: [
            { title: 'Dashboard', url: '/dashboards/dashboard1' },
            { title: 'Send Purchase Information' },
          ],
        },
      },

      {
        path: 'purchase/list',
        component: PurchaselistComponent,
        data: {
          title: 'Purchases List',
          urls: [
            { title: 'Dashboard', url: '/dashboards/dashboard1' },
            { title: 'Purchase List' },
          ],
        },
      },

      {
        path: 'purchase/detail/:id',
        component: PurchaseDetailComponent,
        data: {
          title: 'Purchases Details',
          urls: [
            { title: 'Dashboard', url: '/dashboards/dashboard1' },
            { title: 'Purchases Details' },
          ],
        },
      },

      {
        path: 'roles/add',
        component: AddRoleComponent,
        data: {
          title: 'Add Branch User',
          urls: [
            { title: 'Dashboard', url: '/dashboards/dashboard1' },
            { title: 'Add user' },
          ],
        },
      },
   
      {
        path: 'roles/list',
        component: RolesComponent,
        data: {
          title: 'Branch Users',
          urls: [
            { title: 'Dashboard', url: '/dashboards/dashboard1' },
            { title: 'Branch Users' },
          ],
        },
      },
      {
        path: 'profile',
        component: ProfileComponent,
        data: {
          title: 'Profile',
          urls: [
            { title: 'Dashboard', url: '/dashboards/dashboard1' },
            { title: 'Profile' },
          ],
        },
      },
 

 
    
    
      {
        path: 'employee',
        component: AppEmployeeComponent,
        data: {
          title: 'Employee',
          urls: [
            { title: 'Dashboard', url: '/dashboards/dashboard1' },
            { title: 'Employee' },
          ],
        },
      },

    

      {
        path: 'branch/branch-list',
        component: BranchsComponent,
        data: {
          title: 'Branchs',
          urls: [
            { title: 'Dashboard', url: '/dashboards/dashboard1' },
            { title: 'Branch List' },
          ],
        },
      },

      {
        path: 'branch/notices',
        component: NoticesComponent,
        data: {
          title: 'Notices',
          urls: [
            { title: 'Dashboard', url: '/dashboards/dashboard1' },
            { title: 'Notices List'},
          ],
        },
      },

      
      {
        path: 'branch/insurance',
        component:BranchInsuranceComponent,
        data: {
          title: 'Add Branch Insurance',
          urls: [
            { title: 'Dashboard', url: '/dashboards/dashboard1' },
            { title: 'Branch Insurance' },
          ],
        },
      },

      {
        path: 'branch/detail/:id',
        component:BranchDetailComponent,
        data: {
          title: 'Branch Details',
          urls: [
            { title: 'Dashboard', url: '/dashboards/dashboard1' },
            { title: 'Branch Detail' },
          ],
        },
      },
      {
        path: 'branch/add',
        component: AddBranchComponent,
        data: {
          title: 'Add Branch',
          urls: [
            { title: 'Dashboard', url: '/dashboards/dashboard1' },
            { title: 'Add Branch' },
          ],
        },
      },

      {
        path: 'add-company',
        component: AddCompanyComponent,
        data: {
          title: 'Add Company',
          urls: [
            { title: 'Dashboard', url: '/dashboards/dashboard1' },
            { title: 'Add Commpany' },
          ],
        },
      },

      
      {
        path: 'company',
        component: CompanyComponent,
        data: {
          title: 'Company Details',
          urls: [
            { title: 'Dashboard', url: '/dashboards/dashboard1' },
            { title: 'Commpany Details' },
          ],
        },
      },


      {
        path: 'add-employee',
        component: AddEmployeeComponent,
        data: {
          title: 'Add Employee',
          urls: [
            { title: 'Dashboard', url: '/dashboards/dashboard1' },
            { title: 'Add Employee' },
          ],
        },
      },
      {
        path: 'invoice',
        component: AppInvoiceListComponent,
        data: {
          title: 'Invoice',
          urls: [
            { title: 'Dashboard', url: '/dashboards/dashboard1' },
            { title: 'Invoice' },
          ],
        },
      },
      {
        path: 'addInvoice',
        component: AppAddInvoiceComponent,
        data: {
          title: 'Add Invoice',
          urls: [
            { title: 'Dashboard', url: '/dashboards/dashboard1' },
            { title: 'Add Invoice' },
          ],
        },
      },
      {
        path: 'viewInvoice/:id',
        component: AppInvoiceViewComponent,
        data: {
          title: 'View Invoice',
          urls: [
            { title: 'Dashboard', url: '/dashboards/dashboard1' },
            { title: 'View Invoice' },
          ],
        },
      },
      {
        path: 'editinvoice/:id',
        component: AppEditInvoiceComponent,
        data: {
          title: 'Edit Invoice',
          urls: [
            { title: 'Dashboard', url: '/dashboards/dashboard1' },
            { title: 'Edit Invoice' },
          ],
        },
      },
    ],
  },
];
