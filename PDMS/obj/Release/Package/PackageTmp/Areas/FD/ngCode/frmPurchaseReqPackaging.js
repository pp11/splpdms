app.controller("myCtrl", function ($scope, $http, $filter) {
    $scope.EventPerm(7);
    $scope.btnSaveValue = "Save";
    $scope.isDisable = false;
    $scope.RequisitionPkgDate = $.datepicker.formatDate('dd/mm/yy', new Date());
    var index = null;
    $http({
        method: "GET",
        url: MyApp.rootPath + "UnitInfo/GetUnitInfo"
    }).then(function (response) {
        if (response.data !== "" && response.data.length > 0) {
            $scope.units = response.data;
        } else {
            //toastr.warning("No Data Found!");
        }
    }, function () {
        toastr.warning("Error Occurred");
    });
    //*****************************Showing Project Data after Double Click*******************************//

    $scope.GetProjectList = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "PurchaseReqPackaging/GetProjectList"
        }).then(function (response) {
            if (response.data !== "" && response.data.length > 0) {
                $('#ProjectListModal').modal('show');
                $scope.gridProposalListOptions.data = response.data;
            } else {
                toastr.warning("No Data Found!");
            }
        }, function () {
            toastr.warning("Error Occurred");
        });
    };

    var columnProjectList = [
        { name: 'Department', displayName: "Department", width: "80" },
        { name: 'ProjectNo', displayName: "Project No", width: "250" },
        { name: 'GenericStrength', displayName: "Generic Strength", width: "400" },
        { name: 'DosageName', displayName: "Dosage Form", width: "220" },
        { name: 'CompanyCode', visible: false }
    ];

    $scope.gridProposalListOptions = {
        enableFiltering: true,
        enableSorting: true,
        //enableHorizontalScrollbar: true,
        //enableVerticalScrollbar: true,
        paginationPageSizes: [8, 16, 24],
        paginationPageSize: 8,
        enableColumnResizing: true,
        columnDefs: columnProjectList,
        rowTemplate: rowTemplate()
    };

    function rowTemplate() {
        return '<div ng-class="{ \'grey\':row.entity.ApprovedStatus!=undefiened }" ng-dblclick="grid.appScope.rowDblClickComp(row)" >' +
            '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    }
    $scope.rowDblClickComp = function (row) {
        $scope.Reset();
        $scope.ProjectNo = row.entity.ProjectNo;
        $scope.GenericStrength = row.entity.GenericStrength;
        $scope.DosageForm = row.entity.DosageName;
        $scope.CompanyCode = row.entity.CompanyCode;

        $scope.GetItemListByType();

        $('#ProjectListModal').modal('hide');
    };

    //*****************************ActiveItemTypeList*******************************//
    //$http({
    //    method: "GET",
    //    url: MyApp.rootPath + "ItemType/GetItemTypeListForTools"
    //}).then(function (response) {
    //    $scope.ItemType = response.data;
    //}, function () {
    //    toastr.warning("Error Occurred!");
    //});

    $scope.GetItemListByType = function () {
        $http({
            method: "POST",
            url: MyApp.rootPath + "PurchaseReqAPI/GetItemListByType",
            data: { projectno: $scope.ProjectNo, ItemTypeCode: "10" }
        }).then(function (response) {
            if (response.data !== "" && response.data.length > 0) {
                $scope.frmReqInfo.ItemNameModal = undefined;
                $scope.ItemList = response.data;
            } else {
                $scope.frmReqInfo.ItemNameModal = undefined;
            }
        }, function () {
            toastr.warning("Error Occurred");
        });
    };

    var requisitionColumnList = [
        { name: 'RequisitionToolsDtlID', visible: false },
        { name: 'RequisitionToolsMstID', visible: false },
        { name: 'ItemTypeCode', visible: false },
        { name: 'ItemName', displayName: "Item Name", width: "150" },
        { name: 'Specification', displayName: "Specification", width: "250" },
        { name: 'UnitMeasure', displayName: "Unit", width: "100" },
        { name: 'Qty', displayName: "Qty", width: "100" },
        { name: 'SapPrNo', displayName: "SAP PR No", width: "110" },
        { name: 'SapPrDate', displayName: "SAP PR Date", width: "110" },
        { name: 'Remarks', displayName: "Remarks", width: "100" },
        { name: 'Edit Action ', displayName: "Action", enableFiltering: false, width: "100", cellTemplate: '<div style="text-align:center;position: relative;width:100%;padding:2px 2px 2px 5px;"><button class="btn btn-success btn-sm" ng-click="grid.appScope.editItemGrid(row)"><i class="fa fa-edit"></i>&nbspEdit</button></div>' },
        {
            name: 'Delete Action', displayName: "Action", enableFiltering: false, width: "100", cellTemplate: '<div style="text-align:center;position: relative;width:100%;padding:2px 2px 2px 5px;"><button class="btn btn-danger btn-sm" ng-click="grid.appScope.deleteItemGrid(row)"><i class="fa fa-remove"></i>&nbspDelete</button></div>'
        }
    ];
    $scope.GetItemList = function () {
        $scope.SpecificationModal = "";
        $scope.UnitMeasureModal = "";
        $scope.QtyModal = "";
        $scope.SapPrNoModal = "";
        $scope.SapPrDateModal = "";
        $scope.RemarksModal = "";
    }
    $scope.ShowDataPopUp = function () {
        $scope.frmReqInfo.ItemNameModal = undefined;
        $scope.SpecificationModal = "";
        $scope.UnitMeasureModal = "";
        $scope.QtyModal = "";
        $scope.SapPrNoModal = "";
        $scope.SapPrDateModal = "";
        $scope.RemarksModal = "";

        index = null;
        $('#RequisitionModal').modal('show');
    }

    $scope.addRowToItemGrid = function () {
        if (index != null) {
            $scope.gridRequisitionOptions.data.splice(index, 1);
        }
        $scope.gridRequisitionOptions.data.push({
            RequisitionToolsDtlID: "",
            RequisitionToolsMstID: "",
            ItemTypeCode: "10",
            //ItemTypeName: $scope.frmReqInfo.ItemType.ItemTypeName,
            ItemName: $scope.frmReqInfo.ItemNameModal.ItemName,
            Specification: $scope.SpecificationModal,
            UnitMeasure: $scope.UnitMeasureModal,
            Qty: $scope.QtyModal,
            SapPrNo: $scope.SapPrNoModal,
            SapPrDate: $scope.SapPrDateModal,
            Remarks: $scope.RemarksModal
        });

        //$scope.frmReqInfo.ItemType = undefined;
        $scope.frmReqInfo.ItemNameModal = undefined;
        $scope.SpecificationModal = "";
        $scope.UnitMeasureModal = "";
        $scope.QtyModal = "";
        $scope.SapPrNoModal = "";
        $scope.SapPrDateModal = "";
        $scope.RemarksModal = "";

        index = null;
        $('#RequisitionModal').modal('hide');
    };

    $scope.gridRequisitionOptions = {
        enableFiltering: true,
        enableSorting: true,
        //enableHorizontalScrollbar: true,
        // enableVerticalScrollbar: true,
        enableColumnResizing: true,
        paginationPageSizes: [8, 16, 24],
        paginationPageSize: 8,
        columnDefs: requisitionColumnList
    };

    $scope.editItemGrid = function (row) {
        $('#RequisitionModal').modal('show');

        //$scope.frmReqInfo.ItemType = row.entity;
        $scope.frmReqInfo.ItemNameModal = row.entity;
        $scope.SpecificationModal = row.entity.Specification;
        $scope.UnitMeasureModal = row.entity.UnitMeasure;
        $scope.QtyModal = row.entity.Qty;

        $scope.SapPrNoModal = row.entity.SapPrNo;
        $scope.SapPrDateModal = row.entity.SapPrDate;
        $scope.RemarksModal = row.entity.Remarks;

        index = $scope.gridRequisitionOptions.data.indexOf(row.entity);
    };

    $scope.deleteItemGrid = function (row) {
        index = $scope.gridRequisitionOptions.data.indexOf(row.entity);
        $scope.gridRequisitionOptions.data.splice(index, 1);
    };

    //******** Save Data***********************

    $scope.SaveData = function () {
        if ($scope.gridRequisitionOptions.data.length > 0) {
            $scope.RequisitionPkgMst = {};
            $scope.RequisitionPkgMst.RequisitionPkgMstID = $scope.uiID;
            $scope.RequisitionPkgMst.RequisitionPkgNo = $scope.RequisitionPkgNo;
            $scope.RequisitionPkgMst.ProjectNo = $scope.ProjectNo;
            $scope.RequisitionPkgMst.Remarks = $scope.Remarks;
            $scope.RequisitionPkgMst.CompanyCode = $scope.CompanyCode;

            var RequisitionPkgDtl = $scope.gridRequisitionOptions.data;

            $http({
                method: "post",
                url: MyApp.rootPath + "PurchaseReqPackaging/SaveRequsition",
                datatype: "json",
                data: { mst: $scope.RequisitionPkgMst, dtls: RequisitionPkgDtl, formName: $scope.FormTitle, deptName: $scope.MenuName }
            }).then(function (response) {
                if (response.data.Status === "Yes") {
                    OperationMsg(response.data.Mode);
                    //$scope.uiCode = response.data.Code;
                    $scope.uiID = response.data.ID;
                    $scope.RequisitionPkgNo = response.data.Code;
                    $scope.btnSaveValue = "Update";
                    $scope.isDisabled = true;
                } else {
                    toastr.error("Failed!");
                }
            });
        }
        else {
            toastr.error("Item Details is required");
        }
    };

    $scope.Reset = function () {
        $scope.uiID = "";
        $scope.RequisitionPkgNo = "";
        $scope.ProjectNo = "";
        $scope.DosageForm = "";
        $scope.CompanyCode = "";
        $scope.GenericStrength = "";
        $scope.Remarks = "";
        $scope.btnSaveValue = "Save";
        $scope.isDisable = false;
        $scope.gridRequisitionOptions.data = [];
    }

    //*****************************Showing data From Search Button Click*******************************//

    $scope.GetRequisitionList = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "PurchaseReqPackaging/GetRequisitionList"
        }).then(function (response) {
            if (response.data !== "" && response.data.length > 0) {
                $('#RequisitionListModal').modal('show');
                $scope.gridRequisitionListOptions.data = response.data;
            } else {
                toastr.warning("No Data Found!");
            }
        }, function () {
            toastr.warning("Error Occurred");
        });
    };

    var columnReqList = [
        { name: 'Department', displayName: "Department", width: "80" },
        { name: 'RequisitionPkgMstID', visible: false },
        { name: 'ProjectNo', displayName: "Project No", width: "100" },
        { name: 'RequisitionPkgNo', displayName: "Requisition No", width: "150" },
        { name: 'RequisitionPkgDate', displayName: "Date", cellFilter: "FullDateTime", width: "120" },
        { name: 'GenericStrength', displayName: "Generic Strength", width: "250" },
        { name: 'DosageName', displayName: "Dosage Form", width: "110" },
        { name: 'DepartmentName', displayName: "Department", width: "150" },
        { name: 'RequisitionFinalizeMstID', visible: false },
        { name: 'Remarks', displayName: "Remarks", visible: false },
        { name: 'CompanyCode', displayName: "Remarks", visible: false }
    ];

    $scope.gridRequisitionListOptions = {
        enableFiltering: true,
        enableSorting: true,
        //enableHorizontalScrollbar: true,
        //enableVerticalScrollbar: true,
        paginationPageSizes: [8, 16, 24],
        paginationPageSize: 8,
        enableColumnResizing: true,
        columnDefs: columnReqList,
        rowTemplate: rowTemplateSearch()
    };

    function rowTemplateSearch() {
        return '<div ng-class="{ \'grey\':row.entity.ApprovedStatus!=undefiened }" ng-dblclick="grid.appScope.rowDblClickCompSearch(row)" >' +
            '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    }

    $scope.rowDblClickCompSearch = function (row) {
        $scope.Reset();
        $scope.btnSaveValue = "Update";

        $scope.uiID = row.entity.RequisitionPkgMstID;
        $scope.ProjectNo = row.entity.ProjectNo;
        $scope.GenericStrength = row.entity.GenericStrength;
        $scope.DosageForm = row.entity.DosageName;
        $scope.Remarks = row.entity.Remarks;

        $scope.RequisitionPkgNo = row.entity.RequisitionPkgNo;
        $scope.CompanyCode = row.entity.CompanyCode;
        $scope.RequisitionPkgDate = $filter('FullDateTime')(row.entity.RequisitionPkgDate);

        $scope.GetRequisitionDtlList();
        if (row.entity.RequisitionFinalizeMstID === "" || row.entity.RequisitionFinalizeMstID === undefined || row.entity.RequisitionFinalizeMstID === null) {
            $scope.isDisable = false;
            $scope.btnSaveValue = "Update";
        } else {
            $scope.isDisable = true;
            $scope.btnSaveValue = "Save";
        }
        $('#RequisitionListModal').modal('hide');
    };

    $scope.GetRequisitionDtlList = function () {
        $http({
            method: "POST",
            url: MyApp.rootPath + "PurchaseReqPackaging/GetRequisitionDtlList",
            data: { mstId: $scope.uiID }
        }).then(function (response) {
            if (response.data !== "" && response.data.length > 0) {
                $scope.gridRequisitionOptions.data = response.data;
            } else {
                toastr.warning("No Data Found!");
            }
        }, function () {
            toastr.warning("Error Occurred");
        });
    };
});