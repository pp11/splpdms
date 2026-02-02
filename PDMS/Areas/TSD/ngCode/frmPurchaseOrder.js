app.controller("PurchaseOrderCtrl", function ($scope, $http, $filter) {
    $scope.EventPerm(80);
    $scope.btnSaveValue = "Save";
    $scope.FinalizeNoPlaceholder = "";
    $scope.FinalizeNoClass = "";
    $scope.PoDate = $.datepicker.formatDate('dd/mm/yy', new Date());

    var index = "";

    $scope.GetProjectInfo = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "PurchaseOrder/GetProjectListForPurchaseOrder"
        }).then(function (response) {
            if (response.data.length > 0) {
                $('#AllProjectModal').modal('show');
                $scope.gridAllProjectOptions.data = response.data;
            } else {
                toastr.warning("No Data Found!");
            }
        }, function () {
            toastr.warning("Error Occurred");
        });
    };

    $scope.GetPurchaseOrderList = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "PurchaseOrder/GetPurchaseOrderList"
        }).then(function (response) {
            if (response.data.length > 0) {
                $('#PurchaseOrderModal').modal('show');
                $scope.gridPurchaseOrderOptions.data = response.data;
            } else {
                toastr.warning("No Data Found!");
            }
        }, function () {
            toastr.warning("Error Occurred");
        });
    }

    var columnPurchaseOrderList = [

        { name: 'PoMstID', displayName: "PoMstID", visible: false },
        { name: 'Department', displayName: "Department", width: "100" },
        { name: 'ProjectNo', displayName: "Project No", width: "130" },
        { name: 'GenericStrength', displayName: "Generic & Strength", width: "200" },
        { name: 'DosageName', displayName: "Dosage Form", width: "130" },
        { name: 'RequisitionNo', displayName: "Requisition No", width: "140" },
        { name: 'FinalizeNo', displayName: "Finalize No", width: "120" },
        { name: 'PoNo', displayName: "Po No", width: "120" },
        { name: 'PoDate', displayName: "Po Date", cellFilter: "FullDateTime", width: "180" },
        { name: 'FinalizeDate', displayName: "Finalize Date", cellFilter: "FullDateTime", visible: false },

        { name: 'RequisitionDate', displayName: "Requisition Date", cellFilter: "FullDateTime", visible: false },
        { name: 'ManufacturerName', displayName: "Manufacturer  ", width: "150" },
        { name: 'SupplierName', displayName: "Supplier Name", width: "150" },
        { name: 'LocalAgentName', displayName: "Local Agent Name", width: "150" },
        { name: 'CountryOfOrigin', displayName: "Country Of Origin ", width: "150" },
        { name: 'ProcurementType', displayName: "ProcurementType  ", width: "150" },
        { name: 'SCMShareDate', displayName: "SCM Share Date  ", cellFilter: "FullDateTime", width: "150" },
        { name: 'PaymentMode', displayName: "Payment Mode ", width: "150" },
        { name: 'TotalAmount', displayName: "Total Amount", width: "150" },
        { name: 'Remarks', displayName: "Remarks ", width: "150" }

    ];

    $scope.gridPurchaseOrderOptions = {
        enableFiltering: true,
        enableSorting: true,
        enableColumnResizing: true,
        paginationPageSizes: [8, 16, 24],
        paginationPageSize: 8,
        columnDefs: columnPurchaseOrderList,
        rowTemplate: rowPurchaseOrderTemplate()
    };
    function rowPurchaseOrderTemplate() {
        return '<div   ng-dblclick="grid.appScope.rowPurchaseOrderDblClickComp(row)" >' +
            '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    }
    $scope.rowPurchaseOrderDblClickComp = function (row) {
        $scope.Reset();
        $scope.uiID = row.entity.PoMstID;
        $scope.ProjectNo = row.entity.ProjectNo;
        $scope.GenericStrength = row.entity.GenericStrength;
        $scope.DosageName = row.entity.DosageName;
        $scope.FinalizeNo = row.entity.FinalizeNo;
        $scope.FinalizeDate = $filter('FullDateTime')(row.entity.FinalizeDate);
        $scope.uiCode = row.entity.PoNo;
        $scope.PoDate = $filter('FullDateTime')(row.entity.PoDate);
        $scope.RequisitionNo = row.entity.RequisitionNo;
        $scope.RequisitionDate = $filter('FullDateTime')(row.entity.RequisitionDate);
        $scope.DepartmentName = row.entity.DepartmentName;
        $scope.ManufacturerName = row.entity.ManufacturerName;
        $scope.SupplierName = row.entity.SupplierName;
        $scope.LocalAgentName = row.entity.LocalAgentName;
        $scope.SCMShareDate = $filter('FullDateTime')(row.entity.SCMShareDate);
        $scope.ProcurementType = row.entity.ProcurementType;
        $scope.CountryOfOrigin = row.entity.CountryOfOrigin;
        $scope.PaymentMode = row.entity.PaymentMode;
        $scope.TotalAmount = row.entity.TotalAmount;
        $scope.Remarks = row.entity.Remarks;

        $scope.btnSaveValue = "Update";
        $http({
            method: "POST",
            url: MyApp.rootPath + "PurchaseOrder/GetPurchaseOrderDtlList",
            datatype: "json",
            data: { poMstID: $scope.uiID }
        }).then(function (response) {
            $scope.gridPurchaseOrderDtlOptions.data = response.data;
        }, function () {
            toastr.warning("Error Occurred!");
        });

        $('#PurchaseOrderModal').modal('hide');
    };

    var columnAllProjectList = [

        { name: 'Department', displayName: "Department", width: "100" },
        { name: 'ProjectNo', displayName: "Project No", width: "120" },
        { name: 'GenericStrength', displayName: "Generic & Strength", width: "450" },
        { name: 'DosageName', displayName: "Dosage Form", width: "300" }

    ];
    $scope.gridAllProjectOptions = {
        enableFiltering: true,
        enableSorting: true,
        enableColumnResizing: true,
        paginationPageSizes: [8, 16, 24],
        paginationPageSize: 8,
        columnDefs: columnAllProjectList,
        rowTemplate: rowAllProjectTemplate()
    };
    function rowAllProjectTemplate() {
        return '<div  ng-dblclick="grid.appScope.rowAllProjectDblClickComp(row)" >' +
            '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    }
    $scope.rowAllProjectDblClickComp = function (row) {
        $scope.Reset();

        $scope.ProjectNo = row.entity.ProjectNo;
        $scope.GenericStrength = row.entity.GenericStrength;
        $scope.DosageName = row.entity.DosageName;

        $scope.FinalizeNoPlaceholder = "Please Double Click Here";
        $scope.FinalizeNoClass = "form-white clickable";

        $('#AllProjectModal').modal('hide');
    };

    $scope.GetRequisitionInfoByFinalizeNo = function () {
        if ($scope.ProjectNo == undefined || $scope.ProjectNo == "") {
            return false;
        }
        else {
            $http({
                method: "POST",
                url: MyApp.rootPath + "PurchaseOrder/GetFinalRequisitionInfoByProjectNo",
                datatype: "json",
                data: { ProjectNo: $scope.ProjectNo }
            }).then(function (response) {
                //$('#RequisitionInfoModal').modal('show');

                if (response.data.length > 0) {
                    $('#RequisitionInfoModal').modal('show');
                    $scope.gridFinalRequisitionInfoOptions.data = response.data;
                }
                else { toastr.warning("No Data Found!"); }
            }, function () {
                toastr.warning("Error Occurred!");
            });
        }
    }
    var columnFinalRequisitionInfoList = [
        { name: 'FinalizeNo', displayName: "Finalize No", width: "150" },
        { name: 'FinalizeDate', displayName: "Finalize Date ", cellFilter: "FullDateTime", width: "150" },
        { name: 'RequisitionNo', displayName: "Requisition No", width: "185" },
        { name: 'RequisitionDate', displayName: "Requisition Date", cellFilter: "FullDateTime", visible: false },
        { name: 'DepartmentName', displayName: "Department Name", width: "150" },
        { name: 'ManufacturerName', displayName: "Manufacturer", width: "225" },
        { name: 'SupplierName', displayName: "Supplier", width: "300" },
        { name: 'LocalAgentName', displayName: "Local Agent Name", width: "100" }

    ];
    $scope.gridFinalRequisitionInfoOptions = {
        enableFiltering: true,
        enableSorting: true,
        enableColumnResizing: true,
        paginationPageSizes: [8, 16, 24],
        paginationPageSize: 8,
        columnDefs: columnFinalRequisitionInfoList,
        rowTemplate: rowFinalRequisitionInfoTemplate()
    };
    function rowFinalRequisitionInfoTemplate() {
        return '<div  ng-dblclick="grid.appScope.rowFinalRequisitionInfoDblClickComp(row)" >' +
            '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    }
    $scope.rowFinalRequisitionInfoDblClickComp = function (row) {
        // $scope.Reset();
        $scope.FinalizeNoPlaceholder = "Please Double Click Here";
        $scope.FinalizeNoClass = "form-white clickable";
        $scope.FinalizeNo = row.entity.FinalizeNo;
        $scope.FinalizeDate = $filter('FullDateTime')(row.entity.FinalizeDate);
        $scope.RequisitionNo = row.entity.RequisitionNo;
        $scope.RequisitionDate = $filter('FullDateTime')(row.entity.RequisitionDate);
        $scope.DepartmentName = row.entity.DepartmentName;
        $scope.ManufacturerName = row.entity.ManufacturerName;
        $scope.SupplierName = row.entity.SupplierName;
        $scope.LocalAgentName = row.entity.LocalAgentName;
        $scope.CountryOfOrigin = "";
        $scope.SCMShareDate = "";
        $scope.Remarks = "";
        $scope.ProcurementType = "";
        $scope.PaymentMode = 'TT';
        $scope.uiID = '';
        $scope.btnSaveValue = 'Save'; 

        $http({
            method: "POST",
            url: MyApp.rootPath + "PurchaseOrder/GetPRDtlInfo",
            datatype: "json",
            data: { FinalizeNo: $scope.FinalizeNo, ManufacturerName: $scope.ManufacturerName, SupplierName: $scope.SupplierName, LocalAgentName: $scope.LocalAgentName }
        }).then(function (response) {
            $scope.gridPurchaseOrderDtlOptions.data = response.data;
            var gridPurchaseOrderDtlOptionsValue = $scope.gridPurchaseOrderDtlOptions.data;
            var totalAmount = 0;
            if (gridPurchaseOrderDtlOptionsValue.length > 0) {
                for (var i = gridPurchaseOrderDtlOptionsValue.length - 1; i >= 0; i--) {
                    if (gridPurchaseOrderDtlOptionsValue[i].Amount != "" && gridPurchaseOrderDtlOptionsValue[i].Amount != undefined && gridPurchaseOrderDtlOptionsValue[i].Amount != null) {
                        totalAmount += parseFloat(gridPurchaseOrderDtlOptionsValue[i].Amount);
                    }
                }
                $scope.TotalAmount = totalAmount;
            } 
        }, function () {
            toastr.warning("Error Occurred!");
        });

        $('#RequisitionInfoModal').modal('hide');
    };

    $scope.GetItemInfo = function () {
        $scope.ItemName = $scope.frmPurchaseOrder.ItemType.ItemName;
        $scope.Specification = $scope.frmPurchaseOrder.ItemType.Specification;
        $scope.MOQ = $scope.frmPurchaseOrder.ItemType.MOQ;
        $scope.dptShortName = $scope.frmPurchaseOrder.ItemType.DptShortName;
        $scope.Qty = $scope.frmPurchaseOrder.ItemType.Qty;
        $http({
            method: "POST",
            url: MyApp.rootPath + "PurchaseOrder/GetQuotationDtlInfoByQuotationMstID",
            datatype: "json",
            data: { QuotationMstID: $scope.frmPurchaseOrder.ItemType.QuotationMstID }
        }).then(function (response) {
            if (response.data.length > 0) {
                $scope.gridPurchaseOrderDtlOptions.data = response.data;
                
                
            }
        }, function () {
            toastr.warning("Error Occurred!");
        });
    }

    var columnPurchaseOrderDtlInfo = [

        { name: 'ItemTypeCode', displayName: "ItemTypeCode ", visible: false },
        { name: 'ItemTypeName', displayName: " Item Type", width: "150" },
        { name: 'ItemName', displayName: "Item Name ", width: "150" },
        //{ name: 'ItemDetails', displayName: "Item Details ", width: "150" },
        { name: 'Specification', displayName: "Specification", width: "150" },
        { name: 'UnitMeasure', displayName: "Unit", width: "70" },
        { name: 'Qty', displayName: "Qty", width: "70" },
        { name: 'UnitPrice', displayName: "Price", width: "80" },
        { name: 'MOQ', displayName: "MOQ", width: "70" },
        { name: 'Amount', displayName: "Amount", width: "70" },
        
        { name: 'NoOfBatch', displayName: "No. Of Batch", width: "100" },
        { name: 'QtyPerBatch', displayName: "Qty Per Batch", width: "100" },
        //{ name: 'UnitPrice', displayName: "UnitPrice", width: "100" },
        { name: 'SapPrNo', displayName: "Sap Pr No", width: "100" },
        { name: 'SapPrDate', displayName: "Sap Pr Date", width: "100" },
        { name: 'SapPoNo', displayName: "Sap Po No", width: "100" },
        { name: 'SapPoDate', displayName: "Sap Po Date", width: "100" },
        { name: 'TentativeDeliveryDate', displayName: "Tentative Delivery Date", width: "100" },
        { name: 'Remarks', displayName: "Remarks", width: "100" },
        {
            name: 'Action ', enableFiltering: false, enableSorting: false, width: "100",
            cellTemplate: '<div style="text-align:center;position: relative;width:100%;padding:2px 2px 2px 6px;"><button  class="btn btn-success btn-sm" ng-click="grid.appScope.editgridPurchaseOrderDtlOptionsRow(row)"><i class="fa fa-edit"></i>&nbspEdit</button></div>'
        },
        {
            name: 'Action', enableFiltering: false, enableSorting: false, width: "100",
            cellTemplate: '<div style="text-align:center;position: relative;width:100%;padding:2px 2px 2px 6px;"><button  class="btn btn-danger btn-sm" ng-click="grid.appScope.deletegridPurchaseOrderDtlOptionsRow(row)"><i class="fa fa-remove"></i>&nbspRemove</button></div>'
        }
    ];
    $scope.gridPurchaseOrderDtlOptions = {
        enableFiltering: true,
        enableCellEditing: false,
        enableSorting: true,
        enableColumnResizing: true,
        paginationPageSizes: [8, 16, 24],
        paginationPageSize: 8,
        columnDefs: columnPurchaseOrderDtlInfo
    };
    $scope.addItemgridPurchaseOrderDtlOptions = function () {
        if (index != null) {
            $scope.gridPurchaseOrderDtlOptions.data.splice(index, 1);
        }
        $scope.gridPurchaseOrderDtlOptions.data.push({
            ItemTypeCode: $scope.ItemTypeCodeModal, ItemName: $scope.ItemNameModal,
            ItemTypeName: $scope.ItemTypeNameModal, Specificaton: $scope.SpecificationModal,
            UnitMeasure: $scope.UnitMeasureModal, Qty: $scope.QtyModal, UnitPrice: $scope.PriceModal,
            MOQ: $scope.MOQModal, NoOfBatch: $scope.NoOfBatchModal,
            QtyPerBatch: $scope.QtyPerBatchModal, SapPrNo: $scope.SapPrNoModal,
            SapPrDate: $scope.SapPrDateModal, SapPoNo: $scope.SapPoNoModal, Amount: $scope.AmountModal,
            SapPoDate: $scope.SapPoDateModal, TentativeDeliveryDate: $scope.TentativeDeliveryDateModal,
            Remarks: $scope.RemarksModal
        });
        $scope.ItemTypeCodeModalModal = "";
        $scope.ItemTypeNameModal = "";
        $scope.ItemNameModal = "";
        $scope.SpecificationModal = "";
        $scope.UnitMeasureModal = "";
        $scope.QtyModal = "";
        $scope.PriceModal = "";
        $scope.MOQModal = "";
        $scope.NoOfBatchModal = "";
        $scope.QtyPerBatchModal = "";
        $scope.TentativeDeliveryDateModal = "";
        $scope.SapPrNoModal = "";
        $scope.SapPrDateModal = "";
        $scope.SapPoNoModal = "";
        $scope.SapPoDateModal = "";
        $scope.RemarksModal = "";
        $scope.AmountModal = "";

        index = null;
        $('#PRDetailsModal').modal('hide');
    };
    $scope.editgridPurchaseOrderDtlOptionsRow = function (row) {
        $('#PRDetailsModal').modal('show');
        $scope.ItemTypeCodeModal = row.entity.ItemTypeCode;
        $scope.ItemTypeNameModal = row.entity.ItemTypeName;
        $scope.ItemNameModal = row.entity.ItemName;
        $scope.SpecificationModal = row.entity.Specificaton;
        $scope.UnitMeasureModal = row.entity.UnitMeasure;
        $scope.QtyModal = row.entity.Qty;
        $scope.PriceModal = row.entity.UnitPrice;
        $scope.MOQModal = row.entity.MOQ;
        $scope.NoOfBatchModal = row.entity.NoOfBatch;
        $scope.QtyPerBatchModal = row.entity.QtyPerBatch;
        $scope.TentativeDeliveryDateModal = row.entity.TentativeDeliveryDate;
        $scope.SapPrNoModal = row.entity.SapPrNo;
        $scope.SapPrDateModal = row.entity.SapPrDate;
        $scope.SapPoNoModal = row.entity.SapPoNo;
        $scope.SapPoDateModal = row.entity.SapPoDate;
        $scope.RemarksModal = row.entity.Remarks;
        $scope.AmountModal = row.entity.Amount;

        index = $scope.gridPurchaseOrderDtlOptions.data.indexOf(row.entity);
    };
    $scope.deletegridPurchaseOrderDtlOptionsRow = function (row) {
        index = $scope.gridPurchaseOrderDtlOptions.data.indexOf(row.entity);
        $scope.gridPurchaseOrderDtlOptions.data.splice(index, 1);
    };

    $scope.SaveData = function () {
        //alert($scope.EndDate);
        var rDate = new Date($scope.RequisitionDate.split("/").reverse().join("-"));
        var requisitionDate = (rDate.getMonth() + 1) + '/' + rDate.getDate() + '/' + rDate.getFullYear();
        var fDate = new Date($scope.FinalizeDate.split("/").reverse().join("-"));
        var finalizeDate = (fDate.getMonth() + 1) + '/' + fDate.getDate() + '/' + fDate.getFullYear();
        var sDate = new Date($scope.SCMShareDate.split("/").reverse().join("-"));
        var scmShareDate = (sDate.getMonth() + 1) + '/' + sDate.getDate() + '/' + sDate.getFullYear();
        //var pDate = new Date($scope.PoDate.split("/").reverse().join("-"));
        //var poDate = (pDate.getMonth() + 1) + '/' + pDate.getDate() + '/' + pDate.getFullYear();

        $scope.PoMst = {};
        $scope.PoMst.PoMstID = $scope.uiID;
        $scope.PoMst.PoNo = $scope.uiCode;
        // $scope.PoMst.PoDate = poDate;
        $scope.PoMst.RequisitionNo = $scope.RequisitionNo;
        $scope.PoMst.TotalAmount = $scope.TotalAmount;
        $scope.PoMst.RequisitionDate = requisitionDate;
        $scope.PoMst.SCMShareDate = scmShareDate;
        $scope.PoMst.ProjectNo = $scope.ProjectNo;

        $scope.PoMst.FinalizeNo = $scope.FinalizeNo;
        $scope.PoMst.FinalizeDate = finalizeDate;
        // $scope.PoMst.ItemTypeCode = $scope.frmPurchaseOrder.ItemType.ItemTypeCode;
        $scope.PoMst.SupplierName = $scope.SupplierName;
        $scope.PoMst.ManufacturerName = $scope.ManufacturerName;
        $scope.PoMst.ManufacturerName = $scope.ManufacturerName;
        $scope.PoMst.LocalAgentName = $scope.LocalAgentName;
        $scope.PoMst.CountryOfOrigin = $scope.CountryOfOrigin;
        $scope.PoMst.ProcurementType = $scope.ProcurementType;
        $scope.PoMst.PaymentMode = $scope.PaymentMode;
        $scope.PoMst.Qty = $scope.Qty;
        $scope.PoMst.Remarks = $scope.Remarks;

        var gridPurchaseOrderDtlOptionsValue = $scope.gridPurchaseOrderDtlOptions.data;

        if (gridPurchaseOrderDtlOptionsValue.length < 0) {
            //for (var i = gridPurchaseOrderDtlOptionsValue.length - 1; i >= 0; i--) {
            // if (gridPurchaseOrderDtlOptionsValue[i].AdlStatus === "" && gridPurchaseOrderDtlOptionsValue[i].AdlComments === "" && gridPurchaseOrderDtlOptionsValue[i].TsdStatus === "" && gridPurchaseOrderDtlOptionsValue[i].TsdComments === "") {
            //isValid = false;
            toastr.warning("Enter your value according to the field!");
            return false;
            //}
        }
        //} else {
        //   toastr.warning("Enter your value according to the field!");
        //  return false;
        //}
        $http({
            method: "post",
            url: MyApp.rootPath + "PurchaseOrder/InsertOrUpdatePurchaseOrder",
            datatype: "json",
            data: { poMst: $scope.PoMst, poDtlDb: gridPurchaseOrderDtlOptionsValue, formName: $scope.FormTitle, deptName: $scope.MenuName }
        }).then(function (response) {
            if (response.data.Status == "Yes") {
                OperationMsg(response.data.Mode);
                //$scope.uiCode = response.data.Code;
                $scope.uiID = response.data.ID;
                $scope.uiCode = response.data.Code;
                $scope.btnSaveValue = "Update";
                //$scope.isDisabled = true;
            } else {
                toastr.error("Failed!");
            }
        });
    };
    $scope.Reset = function () {
        $scope.RequisitionNoPlaceholder = "";
        $scope.RequisitionNoClass = "";
        $scope.btnSaveValue = "Save";
        $scope.uiID = "";
        //$scope.uiCode = "";
        $scope.uiID = "";
        $scope.ProjectNo = "";
        $scope.GenericStrength = "";
        $scope.DosageName = "";
        $scope.FinalizeNo = "";
        $scope.FinalizeDate = "";
        $scope.uiCode = "";

        $scope.FinalizeNoPlaceholder = "";
        $scope.FinalizeNoClass = "";

        $scope.RequisitionNo = "";
        $scope.RequisitionDate = "";
        $scope.DepartmentName = "";
        $scope.ManufacturerName = "";
        $scope.SupplierName = "";
        $scope.LocalAgentName = "";
        $scope.SCMShareDate = "";
        $scope.ProcurementType = "";
        $scope.CountryOfOrigin = "";
        $scope.PaymentMode = "TT";
        $scope.Remarks = "";
        $scope.PoDate = $.datepicker.formatDate('dd/mm/yy', new Date());
        $scope.gridPurchaseOrderDtlOptions.data = [];
        //$scope.gridRequisitionInfoOptions.data = [];
        $scope.gridAllProjectOptions.data = [];
        $scope.gridPurchaseOrderOptions.data = [];
        $scope.TotalAmount = "";
        // $scope.GetDocinfo.data = [];
    };
});