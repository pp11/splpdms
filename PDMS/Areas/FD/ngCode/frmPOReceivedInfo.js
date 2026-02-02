app.controller("POReceivedInfoCtrl", function ($scope, $http, $filter) {
    $scope.EventPerm(98);
    $scope.btnSaveValue = "Save";
    $scope.PoNoClass = "";
    $scope.PoNoPlaceholder = "";
    $scope.SendToQADate = $.datepicker.formatDate('dd/mm/yy', new Date());
    //test
    var index = "";
    //$http({
    //    method: "GET",
    //    url: MyApp.rootPath + "ItemType/GetActiveItemTypeList"
    //}).then(function (response) {
    //    $scope.ItemType = response.data;
    //}, function () {
    //    toastr.warning("Error Occurred!");
    //});

    $scope.GetProjectInfo = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "POReceivedInfo/GetProjectListForPOReceivedInfo"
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

    var columnAllProjectList = [
        { name: 'Department', displayName: "Department", width: "80" },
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
        //$scope.RequisitionNo = row.entity.RequisitionNo;
        //$scope.RequisitionDate = $filter('FullDateTime')(row.entity.RequisitionDate);

        $http({
            method: "POST",
            url: MyApp.rootPath + "POReceivedInfo/GetItemTypeListByProjectNo",
            data: { projectNo: $scope.ProjectNo }
        }).then(function (response) {
            if (response.data.length > 0) {
                $scope.ItemType = response.data;
            }
            else {
                toastr.warning("No Data Found!");
            }
        }, function () {
            toastr.warning("Error Occurred!");
        });

       

        $('#AllProjectModal').modal('hide');
    };
    $scope.POInfoByProjectNo = function () {
        if (($scope.ProjectNo == undefined || $scope.ProjectNo == "") && ($scope.frmPOReceivedInfo.ItemType == undefined)) {
            return false;
        } else {
            //if ($scope.uiID == "" || $scope.uiID == undefined) {
            $http({
                method: "POST",
                url: MyApp.rootPath + "POReceivedInfo/GetPOInfo",
                datatype: "json",
                data: { projectNo: $scope.ProjectNo, itemTypeCode: $scope.frmPOReceivedInfo.ItemType.ItemTypeCode, itemName: $scope.frmPOReceivedInfo.ItemType.ItemName, itemTypeName: $scope.frmPOReceivedInfo.ItemType.ItemTypeName }
            }).then(function (response) {
                if (response.data.length > 0) {
                    $scope.gridRequisitionInfoOptions.data = response.data;
                    $('#POInfoModal').modal('show');
                    //$scope.PoNoClass = "form-white clickable";
                    //$scope.PoNoPlaceholder = "Please Double Click Here";
                }
            }, function () {
                toastr.warning("Error Occurred!");
            });
               
           //}
           // else {
            //   return false; 
           //}
        }
    }

    $scope.GetPOInfo = function () {
        if ($scope.ProjectNo == undefined || $scope.ProjectNo == "") {
            return false;
        }
        else {
            //if ($scope.uiID == "" || $scope.uiID == undefined) {
                $scope.uiID = "";
                $scope.PoNo = "";
                $scope.PoDate = "";
                $scope.RequisitionNo = "";
                $scope.RequisitionDate = "";
                $scope.ManufacturerName = "";
                $scope.SupplierName = "";
                $scope.LocalAgentName = "";
                $scope.ReceiveFromVendorDate = "";

                //$scope.frmPOReceivedInfo.ItemType = undefined;
                $scope.ItemName = "";
                $scope.Specification = "";
                $scope.QAControlNo = "";
                $scope.PoQty = "";
                $scope.ReceiveQty = "";
                $scope.UnitMeasure = "";
                $scope.Remarks = "";
                $scope.btnSaveValue = "Save";
                $scope.PoNoClass = "form-white clickable";
                $scope.PoNoPlaceholder = "Please Double Click Here";
                //    } else {
                //$http({
                //    method: "POST",
                //    url: MyApp.rootPath + "POReceivedInfo/GetPOInfo",
                //    datatype: "json",
                //    data: { projectNo: $scope.ProjectNo, itemTypeCode: $scope.frmPOReceivedInfo.ItemType.ItemTypeCode, itemName: $scope.frmPOReceivedInfo.ItemType.ItemName, itemTypeName: $scope.frmPOReceivedInfo.ItemType.ItemTypeName }
                //}).then(function (response) {
                //    if (response.data.length > 0) {
                //        $scope.gridRequisitionInfoOptions.data = response.data;
                //        $scope.PoNoClass = "form-white clickable";
                //        $scope.PoNoPlaceholder = "Please Double Click Here";
                //    } else {
                //        toastr.warning("No Data Found!");
                //    }
                //}, function () {
                //    toastr.warning("Error Occurred!");
                //});
            //}
            //else {
             //   return false;
            //}
        }
    }
    var columnRequisitionInfoList = [
        { name: 'PoNo', displayName: "Po No", width: "200" },
        { name: 'PoDate', displayName: "Po Date ", cellFilter: "FullDateTime", width: "200" },
        { name: 'ItemTypeCode', displayName: "ItemTypeCode", visible: false },
        { name: 'ItemTypeName', displayName: "Item Type ", width: "225" },
        { name: 'ItemName', displayName: "Item Name", width: "225" },
        { name: 'UnitMeasure', displayName: "UnitMeasure", visible: false },
        { name: 'Qty', displayName: "PO Qty", width: "225" },
        { name: 'Specification', displayName: "Specification", width: "225" },
        { name: 'RequisitionNo', displayName: "Requisition No", width: "225" },
        { name: 'RequisitionDate', displayName: "Requisition Date", cellFilter: "FullDateTime", visible: false },
        { name: 'QAControlNo', displayName: "QA Control No", width: "150" },
        { name: 'ManufacturerName', displayName: "Manufacturer", width: "225" },
        { name: 'SupplierName', displayName: "Supplier", width: "300" },
        { name: 'LocalAgentName', displayName: "Local Agent Name", width: "100" }

    ];
    $scope.gridRequisitionInfoOptions = {
        enableFiltering: true,
        enableSorting: true,
        enableColumnResizing: true,
        paginationPageSizes: [8, 16, 24],
        paginationPageSize: 8,
        columnDefs: columnRequisitionInfoList,
        rowTemplate: rowRequisitionInfoTemplate()
    };
    function rowRequisitionInfoTemplate() {
        return '<div  ng-dblclick="grid.appScope.rowRequisitionInfoDblClickComp(row)" >' +
            '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    }
    $scope.rowRequisitionInfoDblClickComp = function (row) {
        // $scope.Reset();
        $scope.uiID ="";
        $scope.PoNo = "";
        $scope.PoDate = "";
        $scope.RequisitionNo = "";
        $scope.RequisitionDate = "";
        $scope.ManufacturerName = "";
        $scope.SupplierName = "";
        $scope.LocalAgentName = "";
        $scope.ReceiveFromVendorDate = "";

        //$scope.frmPOReceivedInfo.ItemType = undefined;
        $scope.ItemName = "";
        $scope.Specification = "";
        $scope.QAControlNo = "";
        $scope.PoQty = "";
        $scope.ReceiveQty = "";
        $scope.UnitMeasure = "";
        $scope.Remarks = "";
        $scope.btnSaveValue = "Save";
        $scope.PoNo = row.entity.PoNo;
        $scope.PoDate = $filter('FullDateTime')(row.entity.PoDate);
        $scope.RequisitionNo = row.entity.RequisitionNo;
        $scope.RequisitionDate = $filter('FullDateTime')(row.entity.RequisitionDate);
        $scope.Specification = row.entity.Specification;
        $scope.ItemTypeCode = row.entity.ItemTypeCode;
        $scope.ItemTypeName = row.entity.ItemTypeName;
        $scope.ItemName = row.entity.ItemName;
        $scope.UnitMeasure = row.entity.UnitMeasure;
        
        $scope.PoQty = row.entity.Qty;
        $scope.ManufacturerName = row.entity.ManufacturerName;
        $scope.SupplierName = row.entity.SupplierName;
        $scope.LocalAgentName = row.entity.LocalAgentName;
        $scope.QAControlNo = row.entity.QAControlNo;

        $('#POInfoModal').modal('hide');
    };

    $scope.GetItemInfo = function () {
        $scope.ItemName = $scope.frmPOReceivedInfo.ItemType.ItemName;
        $scope.Specification = $scope.frmPOReceivedInfo.ItemType.Specification;
        $scope.ManufacturerName = $scope.frmPOReceivedInfo.ItemType.ManufacturerName;
        $scope.SupplierName = $scope.frmPOReceivedInfo.ItemType.SupplierName;
        $scope.LocalAgentName = $scope.frmPOReceivedInfo.ItemType.LocalAgentName;
        $scope.CountryOfOrigin = $scope.frmPOReceivedInfo.ItemType.CountryOfOrigin;
    }

    ////////////////////////////////////////////////////////////////////////////

    $scope.GetPOReceivedInfoList = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "POReceivedInfo/GetPOReceivedInfoList"
        }).then(function (response) {
            if (response.data.length > 0) {
                $('#POReceivedInfoModal').modal('show');
                $scope.gridPOReceivedInfoOptions.data = response.data;
            } else {
                toastr.warning("No Data Found!");
            }
        }, function () {
            toastr.warning("Error Occurred");
        });
    }

    var columnPOReceivedInfoList = [
        { name: 'Department', displayName: "Department", width: "80" },
        { name: 'PoReceiveID', displayName: "SampleSendID", visible: false },
        { name: 'ProjectNo', displayName: "Project No", width: "225" },
        { name: 'GenericStrength', displayName: "Generic & Strength", width: "225" },
        { name: 'DosageName', displayName: "Dosage Form", width: "225" },
        { name: 'ItemTypeCode', displayName: "ItemTypeCode  ", visible: false },
        { name: 'ItemTypeName', displayName: "Item Type Name  ", width: "150" },
        { name: 'ItemName', displayName: "Item  Name  ", width: "150" },
        { name: 'PoNo', displayName: "Po No", width: "150" },
        { name: 'PoDate', displayName: "Po Date", cellFilter: "FullDateTime", width: "325" },
        { name: 'RequisitionNo', displayName: "Requisition No", width: "225" },
        { name: 'RequisitionDate', displayName: "Requisition Date", cellFilter: "FullDateTime", width: "325" },
        { name: 'UnitMeasure', displayName: "UnitMeasure", visible: false },
        { name: 'PoQty', displayName: "Po Qty  ", width: "150" },
        { name: 'ReceiveQty', displayName: "Receive Qty  ", width: "150" },
        { name: 'ManufacturerName', displayName: "Manufacturer  ", width: "150" },
        { name: 'SupplierName', displayName: "Supplier Name", width: "150" },
        { name: 'LocalAgentName', displayName: "Local Agent Name", width: "150" },
        { name: 'QAControlNo', displayName: "QA Control No", width: "150" },
        { name: 'Specification', displayName: "Specification", width: "150" },
        { name: 'Remarks', displayName: "Remarks ", width: "150" }

    ];

    $scope.gridPOReceivedInfoOptions = {
        enableFiltering: true,
        enableSorting: true,
        enableColumnResizing: true,
        paginationPageSizes: [8, 16, 24],
        paginationPageSize: 8,
        columnDefs: columnPOReceivedInfoList,
        rowTemplate: rowPOReceivedInfoTemplate()
    };
    function rowPOReceivedInfoTemplate() {
        return '<div   ng-dblclick="grid.appScope.rowPOReceivedInfoDblClickComp(row)" >' +
            '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    }
    $scope.rowPOReceivedInfoDblClickComp = function (row) {
        $scope.uiID = row.entity.PoReceiveID;
        $scope.ProjectNo = row.entity.ProjectNo;
        $scope.GenericStrength = row.entity.GenericStrength;
        $scope.DosageName = row.entity.DosageName;
        $scope.PoNo = row.entity.PoNo;
        $scope.PoDate = $filter('FullDateTime')(row.entity.PoDate);
        $scope.RequisitionNo = row.entity.RequisitionNo;
        $scope.RequisitionDate = $filter('FullDateTime')(row.entity.RequisitionDate);
        $scope.ManufacturerName = row.entity.ManufacturerName;
        $scope.SupplierName = row.entity.SupplierName;
        $scope.LocalAgentName = row.entity.LocalAgentName;
        $scope.UnitMeasure = row.entity.UnitMeasure;
        $scope.frmPOReceivedInfo.ItemType = row.entity;
        $scope.ItemName = row.entity.ItemName;
        $scope.ItemTypeCode = row.entity.ItemTypeCode;
        $scope.ItemTypeName = row.entity.ItemTypeName;
        $scope.Specification = row.entity.Specification;
        $scope.QAControlNo = row.entity.QAControlNo;
        $scope.PoQty = row.entity.PoQty;
        $scope.ReceiveQty = row.entity.ReceiveQty;

        $scope.Remarks = row.entity.Remarks;
        $scope.btnSaveValue = "Update";
        $('#POReceivedInfoModal').modal('hide');
    }

    $scope.SaveData = function () {
        var pDate = new Date($scope.PoDate.split("/").reverse().join("-"));
        var poDate = (pDate.getMonth() + 1) + '/' + pDate.getDate() + '/' + pDate.getFullYear();
        var rDate = new Date($scope.RequisitionDate.split("/").reverse().join("-"));
        var requisitionDate = (rDate.getMonth() + 1) + '/' + rDate.getDate() + '/' + rDate.getFullYear();

        $scope.PoReceiveInfo = {};
        $scope.PoReceiveInfo.PoReceiveID = $scope.uiID;
        $scope.PoReceiveInfo.PoNo = $scope.PoNo;
        $scope.PoReceiveInfo.PoDate = poDate;
        $scope.PoReceiveInfo.ProjectNo = $scope.ProjectNo;
        $scope.PoReceiveInfo.RequisitionNo = $scope.RequisitionNo;
        $scope.PoReceiveInfo.RequisitionDate = requisitionDate;
        $scope.PoReceiveInfo.SupplierName = $scope.SupplierName;

        $scope.PoReceiveInfo.ManufacturerName = $scope.ManufacturerName;
        $scope.PoReceiveInfo.LocalAgentName = $scope.LocalAgentName;
        $scope.PoReceiveInfo.CountryOfOrigin = $scope.CountryOfOrigin;
        $scope.PoReceiveInfo.ItemTypeCode = $scope.ItemTypeCode;
        $scope.PoReceiveInfo.ItemName = $scope.ItemName;
        $scope.PoReceiveInfo.PoQty = $scope.PoQty;
        $scope.PoReceiveInfo.ReceiveQty = $scope.ReceiveQty;
        $scope.PoReceiveInfo.Remarks = $scope.Remarks;
        $scope.PoReceiveInfo.QAControlNo = $scope.QAControlNo;

        $http({
            method: "post",
            url: MyApp.rootPath + "POReceivedInfo/InsertOrUpdatePOReceivedInfo",
            datatype: "json",
            data: { poReceiveInfo: $scope.PoReceiveInfo, formName: $scope.FormTitle, deptName: $scope.MenuName }
        }).then(function (response) {
            if (response.data.Status == "Yes") {
                OperationMsg(response.data.Mode);
                $scope.uiID = response.data.ID;
                $scope.btnSaveValue = "Update";
                $http({
                    method: "POST",
                    url: MyApp.rootPath + "POReceivedInfo/GetItemTypeListByProjectNo",
                    data: { projectNo: $scope.ProjectNo }
                }).then(function (response) {
                    if (response.data.length > 0) {
                        $scope.ItemType = response.data;
                    }
                }, function () {
                    toastr.warning("Error Occurred!");
                    });


                
            } else {
                toastr.error("Failed!");
            }
        });
    };
    $scope.Reset = function () {
        $scope.uiID = "";
        $scope.ProjectNo = "";
        $scope.GenericStrength = "";
        $scope.DosageName = "";
        $scope.PoNo = "";
        $scope.PoDate = "";
        $scope.RequisitionNo = "";
        $scope.RequisitionDate = "";
        $scope.ManufacturerName = "";
        $scope.SupplierName = "";
        $scope.LocalAgentName = "";
        $scope.ReceiveFromVendorDate = "";
        $scope.UnitMeasure = "";
        $scope.frmPOReceivedInfo.ItemType = undefined;
        $scope.ItemName = "";
        $scope.Specification = "";
        $scope.QAControlNo = "";
        $scope.PoQty = "";
        $scope.ReceiveQty = "";
        $scope.ItemType = [];
        $scope.Remarks = "";
        $scope.btnSaveValue = "Save";
        $scope.PoNoClass = "";
        $scope.PoNoPlaceholder = "";

        //$scope.gridPOReceivedInfoDtlOptions.data = [];
        // $scope.gridRequisitionInfoOptions.data = [];
        // $scope.gridAllProjectOptions.data = [];
        // $scope.gridPOReceivedInfoOptions.data = [];
        //$scope.GetDocinfo.data = [];
    };
});