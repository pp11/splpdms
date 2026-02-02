app.controller("SendSampleQACtrl", function ($scope, $http, $filter) {
    $scope.EventPerm(91);
    $scope.btnSaveValue = "Save";

    $scope.SendToQADate = $.datepicker.formatDate('dd/mm/yy', new Date());

    var index = "";

    $scope.GetProjectInfo = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "SendSampleQA/GetProjectListForSendSampleQA"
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

        { name: 'Department', displayName: "Department", width: "100" },
        { name: 'ProjectNo', displayName: "Project No", width: "120" },
        { name: 'GenericStrength', displayName: "Generic & Strength", width: "325" },
        { name: 'DosageName', displayName: "Dosage Form", width: "150" },
        { name: 'RequisitionNo', displayName: "Requisition No", width: "155" },
        { name: 'RequisitionDate', displayName: "Requisition Date", cellFilter: "FullDateTime", visible: false }
        //{ name: 'PoNo', displayName: "PO No", width: "130" },
        //{ name: 'PoDate', displayName: "PO Date", cellFilter: "FullDateTime", visible: false }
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
        $scope.RequisitionNo = row.entity.RequisitionNo;
        $scope.RequisitionDate = $filter('FullDateTime')(row.entity.RequisitionDate);
        //$scope.PoNo = row.entity.PoNo;
        //$scope.PoDate = $filter('FullDateTime')(row.entity.PoDate);

        $http({
            method: "POST",
            url: MyApp.rootPath + "SendSampleQA/GetItemInfoByPoNo",
            datatype: "json",
            data: { poNo: $scope.ProjectNo }
        }).then(function (response) {
            $scope.ItemTypeInfoes = response.data;
        }, function () {
            toastr.warning("Error Occurred!");
        });

        $('#AllProjectModal').modal('hide');
    };

    $scope.GetRequisitionInfoByFinalizeNo = function () {
        if ($scope.ProjectNo === undefined || $scope.ProjectNo === "") {
            return false;
        }
        else {
            $('#RequisitionInfoModal').modal('show');
        }
    };

    var columnFinalRequisitionInfoList = [
        { name: 'FinalizeNo', displayName: "Finalize No", width: "200" },
        { name: 'FinalizeDate', displayName: "Finalize Date ", cellFilter: "FullDateTime", width: "200" },
        { name: 'RequisitionNo', displayName: "Requisition No", width: "225" },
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

        $http({
            method: "POST",
            url: MyApp.rootPath + "SendSampleQA/GetPRDtlInfo",
            datatype: "json",
            data: { FinalizeNo: $scope.FinalizeNo, ManufacturerName: $scope.ManufacturerName, SupplierName: $scope.SupplierName, LocalAgentName: $scope.LocalAgentName }
        }).then(function (response) {
            $scope.gridSendSampleQADtlOptions.data = response.data;
        }, function () {
            toastr.warning("Error Occurred!");
        });

        $('#RequisitionInfoModal').modal('hide');
    };

    $scope.GetItemInfo = function () {
        $scope.uiID = "";
        $scope.btnSaveValue = "Save";
        //$scope.frmSendSampleQA.ItemType = [];
        $http({
            method: "POST",
            url: MyApp.rootPath + "SendSampleQA/GetItemInfoByPoNo",
            datatype: "json",
            data: { poNo: $scope.ProjectNo }
        }).then(function (response) {
            $scope.ItemTypeInfoes = response.data;
        }, function () {
            toastr.warning("Error Occurred!");
        });
        $scope.ItemName = $scope.frmSendSampleQA.ItemType.ItemName;
        //$scope.Specification = $scope.frmSendSampleQA.ItemType.Specification;
        $scope.ManufacturerName = $scope.frmSendSampleQA.ItemType.ManufacturerName;
        $scope.SupplierName = $scope.frmSendSampleQA.ItemType.SupplierName;
        $scope.LocalAgentName = $scope.frmSendSampleQA.ItemType.LocalAgentName;
        //$scope.CountryOfOrigin = $scope.frmSendSampleQA.ItemType.CountryOfOrigin;
        $scope.ReceiveFromVendorDate = "";
        $scope.Remarks = "";
        $scope.SendToQADate = $.datepicker.formatDate('dd/mm/yy', new Date());
    };

    ////////////////////////////////////////////////////////////////////////////

    $scope.GetSendSampleQAList = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "SendSampleQA/GetSendSampleQAList"
        }).then(function (response) {
            if (response.data.length > 0) {
                $('#SendSampleQAModal').modal('show');
                $scope.gridSendSampleQAOptions.data = response.data;
            } else {
                toastr.warning("No Data Found!");
            }
        }, function () {
            toastr.warning("Error Occurred");
        });
    };

    var columnSendSampleQAList = [

        { name: 'SampleSendID', displayName: "SampleSendID", visible: false },
        { name: 'Department', displayName: "Department", width: "100" },
        { name: 'ProjectNo', displayName: "Project No", width: "225" },
        { name: 'GenericStrength', displayName: "Generic & Strength", width: "225" },
        { name: 'DosageName', displayName: "Dosage Form", width: "225" },
        { name: 'ItemTypeCode', displayName: "ItemTypeCode  ", visible: false },
        { name: 'ItemTypeName', displayName: "Item Type Name  ", width: "150" },
        { name: 'Specification', displayName: "Specification", width: "150" },
        { name: 'RequisitionNo', displayName: "Requisition No", width: "225" },
        { name: 'RequisitionDate', displayName: "Requisition Date", cellFilter: "FullDateTime", width: "325" },
        //{ name: 'PoNo', displayName: "Po No", width: "225" },
        //{ name: 'PoDate', displayName: "Po Date", cellFilter: "FullDateTime", width: "325" },
        { name: 'ManufacturerName', displayName: "Manufacturer  ", width: "150" },
        { name: 'SupplierName', displayName: "Supplier Name", width: "150" },
        { name: 'LocalAgentName', displayName: "Local Agent Name", width: "150" },
        //{ name: 'CountryOfOrigin', displayName: "Country Of Origin ", width: "150" },
        { name: 'SampleSendDate', displayName: "Sample Send Date", cellFilter: "FullDateTime", width: "325" },
        { name: 'ReceiveFromVendorDate', displayName: "Receive From Vendor Date ", cellFilter: "FullDateTime", width: "150" },
        { name: 'Remarks', displayName: "Remarks ", width: "150" }

    ];

    $scope.gridSendSampleQAOptions = {
        enableFiltering: true,
        enableSorting: true,
        enableColumnResizing: true,
        paginationPageSizes: [8, 16, 24],
        paginationPageSize: 8,
        columnDefs: columnSendSampleQAList,
        rowTemplate: rowSendSampleQATemplate()
    };
    function rowSendSampleQATemplate() {
        return '<div   ng-dblclick="grid.appScope.rowSendSampleQADblClickComp(row)" >' +
            '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    }
    $scope.rowSendSampleQADblClickComp = function (row) {
        $scope.Reset();
        $scope.uiID = row.entity.SampleSendID;
        $scope.ProjectNo = row.entity.ProjectNo;
        $scope.GenericStrength = row.entity.GenericStrength;
        $scope.DosageName = row.entity.DosageName;
        //$scope.PoNo = row.entity.PoNo;
        //$scope.PoDate = $filter('FullDateTime')(row.entity.PoDate);
        $scope.RequisitionNo = row.entity.RequisitionNo;
        $scope.RequisitionDate = $filter('FullDateTime')(row.entity.RequisitionDate);
        $scope.ManufacturerName = row.entity.ManufacturerName;
        $scope.SupplierName = row.entity.SupplierName;
        $scope.LocalAgentName = row.entity.LocalAgentName;
        $scope.ReceiveFromVendorDate = $filter('FullDateTime')(row.entity.ReceiveFromVendorDate);
        $scope.SendToQADate = $filter('FullDateTime')(row.entity.SampleSendDate);

        $scope.frmSendSampleQA.ItemType = row.entity;
        $scope.ItemName = row.entity.ItemName;
        //$scope.Specification = row.entity.Specification;
        //$scope.CountryOfOrigin = row.entity.CountryOfOrigin;

        $scope.Remarks = row.entity.Remarks;
        $scope.btnSaveValue = "Update";
        $('#SendSampleQAModal').modal('hide');
    };

    $scope.SaveData = function () {
        var rFDate = new Date($scope.ReceiveFromVendorDate.split("/").reverse().join("-"));
        var receiveFromVendorDate = (rFDate.getMonth() + 1) + '/' + rFDate.getDate() + '/' + rFDate.getFullYear();

        $scope.TSDSampleSendInfo = {};
        $scope.TSDSampleSendInfo.SampleSendID = $scope.uiID;
        //$scope.TSDSampleSendInfo.PoNo = $scope.PoNo;
        $scope.TSDSampleSendInfo.ProjectNo = $scope.ProjectNo;
        $scope.TSDSampleSendInfo.RequisitionNo = $scope.RequisitionNo;
        $scope.TSDSampleSendInfo.SupplierName = $scope.SupplierName;

        $scope.TSDSampleSendInfo.ManufacturerName = $scope.ManufacturerName;
        $scope.TSDSampleSendInfo.LocalAgentName = $scope.LocalAgentName;
        //$scope.TSDSampleSendInfo.CountryOfOrigin = $scope.CountryOfOrigin;
        $scope.TSDSampleSendInfo.ItemTypeCode = $scope.frmSendSampleQA.ItemType.ItemTypeCode;
        $scope.TSDSampleSendInfo.ItemName = $scope.frmSendSampleQA.ItemType.ItemName;
        $scope.TSDSampleSendInfo.ReceiveFromVendorDate = receiveFromVendorDate;
        $scope.TSDSampleSendInfo.Remarks = $scope.Remarks;

        $http({
            method: "post",
            url: MyApp.rootPath + "SendSampleQA/InsertOrUpdateSendSampleQA",
            datatype: "json",
            data: { TSDSampleSendInfo: $scope.TSDSampleSendInfo, formName: $scope.FormTitle, deptName: $scope.MenuName }
        }).then(function (response) {
            if (response.data.Status === "Yes") {
                OperationMsg(response.data.Mode);
                $scope.uiID = response.data.ID;
                $scope.btnSaveValue = "Update";
                $http({
                    method: "POST",
                    url: MyApp.rootPath + "SendSampleQA/GetItemInfoByPoNo",
                    datatype: "json",
                    data: { poNo: $scope.ProjectNo }
                }).then(function (response) {
                    $scope.ItemTypeInfoes = response.data;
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
        //$scope.PoNo = "";
        //$scope.PoDate = "";
        $scope.RequisitionNo = "";
        $scope.RequisitionDate = "";
        $scope.ManufacturerName = "";
        $scope.SupplierName = "";
        $scope.LocalAgentName = "";
        $scope.ReceiveFromVendorDate = "";

        $scope.frmSendSampleQA.ItemType = undefined;
        $scope.ItemTypeInfoes = [];
        $scope.ItemName = "";
        $scope.Specification = "";
        //$scope.CountryOfOrigin = "";
        $scope.SendToQADate = $.datepicker.formatDate('dd/mm/yy', new Date());
        $scope.Remarks = "";
        $scope.btnSaveValue = "Save";

        //$scope.gridSendSampleQADtlOptions.data = [];
        // $scope.gridRequisitionInfoOptions.data = [];
        $scope.gridAllProjectOptions.data = [];
        $scope.gridSendSampleQAOptions.data = [];
        //$scope.GetDocinfo.data = [];
    };
});