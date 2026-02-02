app.controller("myCtrl", function ($scope, $http, $filter) {
    $scope.labelValue = "Proposal No";
    $scope.isVisible = true;
    //$scope.ManufacturingFeasibilityStudyClick = function () {
    //    $scope.ProposalNo = "";
    //    $scope.ProposalNoShow = true;
    //    $scope.ProposalNoRequired = true;
    //    $scope.ProjectNoShow = false;
    //    $scope.ProjectNoRequired = false;
    //    $scope.companyDtlsShow = false;

    //};
    //$scope.POPVbatchDetailsClick = function () {
    //    $scope.ProjectNo = "";
    //    $scope.ProposalNoShow = false;
    //    $scope.ProposalNoRequired = false;
    //    $scope.ProjectNoShow = true;
    //    $scope.ProjectNoRequired = true;
    //    $scope.companyDtlsShow = true;

    //};
    //$scope.GetCompanyUnitCode = function () {
    //    $scope.ProjectNo = "";
    //    $scope.ProposalNo = "";
    //    $scope.RequisitionNo = "";
    //    $scope.SelComUnitCode = $scope.CompUnitCode;
    //};
    $scope.GridReportClick = function (element) {
        $scope.isVisible = false;
        //var src = row.entity.FilePath;
        //alert(element.defaultValue);
        var src = element.defaultValue;
        var win = window.open(src, '_blank');
        win.focus();
    };
    $scope.Reset = function () {
        $scope.isVisible = true;
        $scope.ProjectNo = "";
        $scope.ProposalNo = "";
        $(".btn-reset").each(function (i) {
            this.checked = false;
        });
        $scope.FromDate = "";
        $scope.ToDate = "";
    };
    //$scope.GetCompanyList = function () {
    //    $http({
    //        method: "GET",
    //        url: MyApp.rootPath + "CompanyInfo/GetCompanyList"
    //    }).then(function (response) {
    //        $scope.compListCombo = response.data;
    //    }, function () {
    //        alert("Error Loading Category");
    //    });
    //};
    //$scope.GetCompanyList();

    //$scope.GetUnitByCompany = function () {
    //    $scope.ProjectNo = "";
    //    $scope.ProposalNo = "";
    //    $scope.RequisitionNo = "";
    //    $scope.RequisitionNoByProjNo = "";
    //    $scope.ItemName = "";
    //    $scope.ItemTypeName = "";
    //    $http({
    //        method: "POST",
    //        url: MyApp.rootPath + "CompUnitInfo/GetUnitByCompany",
    //        data: { CompCode: $scope.CompanyCode }
    //    }).then(function (response) {
    //        $scope.unitListCombo = response.data;
    //        $scope.CompUnitCode = "";
    //        $scope.SelComUnitCode = "";
    //        $scope.SelComCode = $scope.CompanyCode;
    //    }, function () {
    //        alert("Error Loading Category");
    //    });
    //};
    //added all
    //$scope.GetReportData = function () {
    //    if ($scope.FromDate == "" || $scope.FromDate == undefined || $scope.ToDate == "" || $scope.ToDate == undefined) {
    //        toastr.warning("Please provide daterange!");
    //        return false;
    //    }
    //    var radioButton = $('input[name="ReportName"]:checked').val();
    //    if (radioButton == "Manufacturing Feasibility Study") {
    //        $http({
    //            method: "post",
    //            url: MyApp.rootPath + "ADLFPRpt/GetFeasibilityReportList",
    //            data: { FromDate: $scope.FromDate, ToDate: $scope.ToDate }
    //        }).then(function (response) {
    //            //if (response.data !== "") {
    //            if (response.data.length > 0) {
    //                $('#MFReportModal').modal('show');
    //                $scope.gridMFReportOptions.data = response.data;
    //                var newobj = { "ProposalNo": "ALL", "GenericStrength": "ALL", "TherapeuticName": "ALL", "Indication": "ALL", "DosageName": "ALL", "Comments": "ALL" };
    //                $scope.gridMFReportOptions.data.unshift(newobj);
    //            } else {
    //                toastr.warning("No Data Found!");
    //            }
    //        }, function () {
    //            toastr.warning("Error Occurred");
    //        });
    //    }
    //    else if (radioButton == "PO PV batch Details") {
    //        $http({
    //            method: "post",
    //            url: MyApp.rootPath + "ADLFPRpt/GetPoPvBatctDetailsList",
    //            data: { FromDate: $scope.FromDate, ToDate: $scope.ToDate, CompanyCode: $scope.CompanyCode, CompanyUnitCode: $scope.CompUnitCode }
    //        }).then(function (response) {
    //            //if (response.data !== "") {
    //            if (response.data.length > 0) {
    //                $('#PoPvBatchDtlModal').modal('show');
    //                $scope.gridPoPvBatchDtlOptions.data = response.data;
    //                var newobj = { "ProjectNo": "ALL", "GenericStrength": "ALL", "TherapeuticName": "ALL", "DosageName": "ALL", "RequisitionDate": "ALL", "CompanyName": "ALL", "CompUnitName": "ALL" };
    //                $scope.gridPoPvBatchDtlOptions.data.unshift(newobj);
    //            } else {
    //                toastr.warning("No Data Found!");
    //            }
    //        }, function () {
    //            toastr.warning("Error Occurred");
    //        });
    //    }
    //    else if (radioButton == "PO Receive Details") {
    //        $http({
    //            method: "post",
    //            url: MyApp.rootPath + "ADLFPRpt/GetPoReceiveDetailsList",
    //            data: { FromDate: $scope.FromDate, ToDate: $scope.ToDate, CompanyCode: $scope.CompanyCode, CompanyUnitCode: $scope.CompUnitCode }
    //        }).then(function (response) {
    //            //if (response.data !== "") {
    //            if (response.data.length > 0) {
    //                $('#PoReceiveDtlModal').modal('show');
    //                $scope.gridPoReceiveDtlOptions.data = response.data;
    //                var newobj = { "ProjectNo": "ALL", "GenericStrength": "ALL", "TherapeuticName": "ALL", "DosageName": "ALL", "RequisitionDate": "ALL", "CompanyName": "ALL", "CompUnitName": "ALL" };
    //                $scope.gridPoReceiveDtlOptions.data.unshift(newobj);
    //            } else {
    //                toastr.warning("No Data Found!");
    //            }
    //        }, function () {
    //            toastr.warning("Error Occurred");
    //        });
    //    }
    //    else {
    //        toastr.warning("Please Select a Report Type.");
    //    }

    //};
    var mfColumnList = [
        { name: 'ManufacturingFeasibilityRepID', displayName: "ManufacturingFeasibilityRepID", visible: false },
        { name: 'Department', displayName: "Department", width: "100" },
        { name: 'ProposalNo', displayName: "Proposal No", width: "100" },
        //{ name: 'ProposalID', displayName: "ProposalID", visible: false },
        //{ name: 'ProposalDate', displayName: "Proposal Date", cellFilter: "FullDateTime", width: "10%" },
        { name: 'ProductNatureName', displayName: "Product Nature Name", visible: false },
        { name: 'TherapeuticClass', displayName: "TherapeuticClass", visible: false },
        { name: 'GenericStrength', displayName: "Generic & Strength", width: "200" },
        { name: 'TherapeuticName', displayName: "Therapeutic Class", width: "180" },

        { name: 'Indication', displayName: "Indication", width: "200" },
        { name: 'DosageForm', displayName: "DosageForm", visible: false },
        { name: 'DosageName', displayName: "Dosage Form", width: "100" },
        { name: 'PackSizeName', displayName: "Pack Size Name", visible: false },
        { name: 'PackagingName', displayName: "Packaging Name", visible: false },
        { name: 'Comments', displayName: "Comments", width: "100" }
    ];

    $scope.gridMFReportOptions = {
        enableFiltering: true,
        enableSorting: true,
        //enableHorizontalScrollbar: true,
        //enableVerticalScrollbar: true,
        enableColumnResizing: true,
        paginationPageSizes: [8, 16, 24],
        paginationPageSize: 8,
        columnDefs: mfColumnList,
        rowTemplate: rowTemplateMF()
    };

    function rowTemplateMF() {
        return '<div ng-class="{ \'grey\':row.entity.ApprovedStatus!=undefiened }" ng-dblclick="grid.appScope.rowDblClickCompSearchMF(row)" >' +
            '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    }

    $scope.rowDblClickCompSearchMF = function (row) {
        $scope.ProposalNo = row.entity.ProposalNo;
        $('#MFReportModal').modal('hide');
    };

    var columnAllProposalList = [
        { name: 'MfrID', displayName: "MfrID", visible: false },
        { name: 'MfrNo', displayName: "Mfr No", width: "80" },
        { name: 'Department', displayName: "Department", width: "100" },
        { name: 'ProposalNo', displayName: "Proposal No", width: "90" },
        { name: 'MfrStatus', displayName: "Status", visible: false },
        { name: 'GenericStrength', displayName: "Generic & Strength", width: "400" },
        { name: 'DosageName', displayName: "Dosage Form", width: "300" },
        { name: 'PreparedBy', displayName: "Prepared By", visible: false }
    ];

    $scope.gridAllProposalOptions = {
        enableFiltering: true,
        enableSorting: true,
        enableColumnResizing: true,
        paginationPageSizes: [8, 16, 24],
        paginationPageSize: 8,
        columnDefs: columnAllProposalList,
        rowTemplate: rowTemplate()
    };

    function rowTemplate() {
        return '<div  ng-dblclick="grid.appScope.rowDblClickComp(row)" >' +
            '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    }
    $scope.rowDblClickComp = function (row) {
        $scope.ProposalNo = row.entity.ProposalNo;
        $('#AllProposalModal').modal('hide');
    }

    var columnPoPvBatchDtlList = [
        { name: 'Department', displayName: "Department", width: 100 },
        { name: 'ProjectNo', displayName: "Project No", width: "100" },
        { name: 'GenericStrength', displayName: "Generic Strength", width: "200" },
        { name: 'TherapeuticName', displayName: "Therapeutic Name", width: "200" },
        { name: 'DosageName', displayName: "Dosage Name", width: "200" },
        { name: 'RequisitionDate', displayName: "Requisition Date", cellFilter: "FullDateTime", width: "100" },
        { name: 'CompanyName', displayName: "Company Name", width: "250" },
        { name: 'CompUnitName', displayName: "Comp Unit Name", width: "250" },
    ];

    $scope.gridPoPvBatchDtlOptions = {
        enableFiltering: true,
        enableSorting: true,
        enableColumnResizing: true,
        paginationPageSizes: [8, 16, 24],
        paginationPageSize: 8,
        columnDefs: columnPoPvBatchDtlList,
        rowTemplate: rowPoPvBatchDtlTemplate()
    };

    function rowPoPvBatchDtlTemplate() {
        return '<div  ng-dblclick="grid.appScope.rowPoPvBatchDtlDblClickComp(row)" >' +
            '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    }
    $scope.rowPoPvBatchDtlDblClickComp = function (row) {
        $scope.ProjectNo = row.entity.ProjectNo;
        $('#PoPvBatchDtlModalClose').click();
    }
    var columnPoReceiveDtlList = [
        { name: 'Department', displayName: "Department", width: 100 },
        { name: 'ProjectNo', displayName: "Project No", width: "100" },
        { name: 'GenericStrength', displayName: "Generic Strength", width: "200" },
        { name: 'TherapeuticName', displayName: "Therapeutic Name", width: "200" },
        { name: 'DosageName', displayName: "Dosage Name", width: "200" },
        { name: 'PoReceiveDate', displayName: "Po Receive Date", cellFilter: "FullDateTime", width: "100" },
        { name: 'CompanyName', displayName: "Company Name", width: "250" },
        { name: 'CompUnitName', displayName: "Comp Unit Name", width: "250" },
    ];

    $scope.gridPoReceiveDtlOptions = {
        enableFiltering: true,
        enableSorting: true,
        enableColumnResizing: true,
        paginationPageSizes: [8, 16, 24],
        paginationPageSize: 8,
        columnDefs: columnPoReceiveDtlList,
        rowTemplate: rowPoReceiveDtlTemplate()
    };

    function rowPoReceiveDtlTemplate() {
        return '<div  ng-dblclick="grid.appScope.rowPoReceiveDtlDblClickComp(row)" >' +
            '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    }
    $scope.rowPoReceiveDtlDblClickComp = function (row) {
        $scope.ProjectNo = row.entity.ProjectNo;
        $('#PoReceiveDtlModalClose').click();
    }
});