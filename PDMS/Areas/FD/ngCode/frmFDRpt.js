app.controller("myCtrl", function ($scope, $http, $filter) {
    $scope.labelValue = "Proposal No";
    $scope.isVisible = true;

    var firstDay = new Date(new Date().getFullYear(), 0, 1);
    firstDay = ('0' + firstDay.getDate()).slice(-2) + '/' + ('0' + (firstDay.getMonth() + 1)).slice(-2) + '/' + firstDay.getFullYear();
    var toDay = new Date();
    toDay = ('0' + toDay.getDate()).slice(-2) + '/' + ('0' + (toDay.getMonth() + 1)).slice(-2) + '/' + toDay.getFullYear();
    $scope.FromDate = firstDay;
    $scope.ToDate = toDay;
    $scope.ManufacturingFeasibilityStudyClick = function () {
        $scope.isVisible = true;
        $scope.ProposalNo = "";
        $scope.ProposalNoShow = true;
        $scope.ProposalNoRequired = true;
        $scope.ProjectNoShow = false;
        $scope.ProjectNoRequired = false;
        $scope.companyDtlsShow = false;
    };
    $scope.POPVbatchDetailsClick = function () {
        $scope.isVisible = true;
        $scope.ProjectNo = "";
        $scope.ProposalNoShow = false;
        $scope.ProposalNoRequired = false;
        $scope.ProjectNoShow = true;
        $scope.ProjectNoRequired = true;
        $scope.companyDtlsShow = true;
    };
    $scope.GetCompanyUnitCode = function () {
        $scope.ProjectNo = "";
        $scope.ProposalNo = "";
        $scope.RequisitionNo = "";
        $scope.SelComUnitCode = $scope.CompUnitCode;
    };
    $scope.GridReportClick = function (element) {
        $scope.isVisible = false;
        //var src = row.entity.FilePath;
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
        $scope.FromDate = firstDay;
        $scope.ToDate = toDay;
        $scope.ReportName = "";
        $scope.GetReportsByForm();
    };
    $scope.GetCompanyList = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "CompanyInfo/GetActiveCompanyInfoList"
        }).then(function (response) {
            $scope.compListCombo = response.data;
        }, function () {
            alert("Error Loading Category");
        });
    };
    $scope.GetCompanyList();

    $scope.GetUnitByCompany = function () {
        $scope.ProjectNo = "";
        $scope.ProposalNo = "";
        $scope.RequisitionNo = "";
        $scope.RequisitionNoByProjNo = "";
        $scope.ItemName = "";
        $scope.ItemTypeName = "";
        $http({
            method: "POST",
            url: MyApp.rootPath + "CompUnitInfo/GetUnitByCompany",
            data: { CompCode: $scope.CompanyCode }
        }).then(function (response) {
            $scope.unitListCombo = response.data;
            $scope.CompUnitCode = "";
            $scope.SelComUnitCode = "";
            $scope.SelComCode = $scope.CompanyCode;
        }, function () {
            alert("Error Loading Category");
        });
    };
    //added all
    $scope.GetReportData = function () {
        if ($scope.FromDate === "" || $scope.FromDate === undefined || $scope.ToDate === "" || $scope.ToDate === undefined) {
            toastr.warning("Please provide daterange!");
            return false;
        }
        //var radioButton = $('input[name="ReportName"]:checked').val();
        if ($scope.ReportName === "Manufacturing Feasibility Study") {
            $http({
                method: "post",
                url: MyApp.rootPath + "FDRpt/GetFeasibilityReportList",
                data: { FromDate: $scope.FromDate, ToDate: $scope.ToDate }
            }).then(function (response) {
                //if (response.data !== "") {
                if (response.data.length > 0) {
                    $('#MFReportModal').modal('show');
                    $scope.gridMFReportOptions.data = response.data;
                    var newobj = { "ProposalNo": "ALL", "GenericStrength": "ALL", "TherapeuticName": "ALL", "DosageName": "ALL", "ProductNatureName": "ALL", "Comments": "ALL" };
                    $scope.gridMFReportOptions.data.unshift(newobj);
                } else {
                    toastr.warning("No Data Found!");
                }
            }, function () {
                toastr.warning("Error Occurred");
            });
        }
        else if ($scope.ReportName === "PO/PV batch Details") {
            $http({
                method: "post",
                url: MyApp.rootPath + "FDRpt/GetPoPvBatctDetailsList",
                data: { FromDate: $scope.FromDate, ToDate: $scope.ToDate, CompanyCode: $scope.CompanyCode, CompanyUnitCode: $scope.CompUnitCode }
            }).then(function (response) {
                if (response.data.length > 0) {
                    $('#PoPvBatchDtlModal').modal('show');
                    $scope.gridPoPvBatchDtlOptions.data = response.data;
                    var newobj = { "ProjectNo": "ALL", "GenericStrength": "ALL", "TherapeuticName": "ALL", "DosageName": "ALL", "RequisitionDate": "ALL", "CompUnitName": "ALL" };
                    $scope.gridPoPvBatchDtlOptions.data.unshift(newobj);
                } else {
                    toastr.warning("No Data Found!");
                }
            }, function () {
                toastr.warning("Error Occurred");
            });
        }
        else if ($scope.ReportName === "PO Receive Details") {
            $http({
                method: "post",
                url: MyApp.rootPath + "FDRpt/GetPoReceiveDetailsList",
                data: { FromDate: $scope.FromDate, ToDate: $scope.ToDate, CompanyCode: $scope.CompanyCode, CompanyUnitCode: $scope.CompUnitCode }
            }).then(function (response) {
                if (response.data.length > 0) {
                    $('#PoReceiveDtlModal').modal('show');
                    $scope.gridPoReceiveDtlOptions.data = response.data;
                    var newobj = { "ProjectNo": "ALL", "GenericStrength": "ALL", "TherapeuticName": "ALL", "DosageName": "ALL", "RequisitionDate": "ALL", "CompanyName": "ALL", "CompUnitName": "ALL" };
                    $scope.gridPoReceiveDtlOptions.data.unshift(newobj);
                } else {
                    toastr.warning("No Data Found!");
                }
            }, function () {
                toastr.warning("Error Occurred");
            });
        }
        else {
            toastr.warning("Please Select a Report Type.");
        }
    };
    var mfColumnList = [
        { name: 'Department', displayName: "Department", width: "100" },
        { name: 'ProposalNo', displayName: "Proposal No", width: "200" },
        { name: 'GenericStrength', displayName: "Generic & Strength", width: "200" },
        { name: 'TherapeuticName', displayName: "Therapeutic Class", width: "200" },
        { name: 'DosageName', displayName: "Dosage Form", width: "200" },
        { name: 'ProductNatureName', displayName: "Product Nature", width: "100" },
        { name: 'Comments', displayName: "Comments", width: "200" }
    ];

    $scope.gridMFReportOptions = {
        enableFiltering: true,
        enableSorting: true,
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
    };

    var columnPoPvBatchDtlList = [
        { name: 'ProjectNo', displayName: "Project No", width: "100" },
        { name: 'GenericStrength', displayName: "Generic Strength", width: "250" },
        { name: 'TherapeuticName', displayName: "Therapeutic Name", width: "200" },
        { name: 'DosageName', displayName: "Dosage Name", width: "200" },
      //  { name: 'RequisitionDate', displayName: "Requisition Date", cellFilter: "FullDateTime", width: "100",visible:false },
        { name: 'CompanyName', displayName: "Company Name", width: "250" },
        { name: 'CompUnitName', displayName: "Comp Unit Name", width: "300" }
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
    };
    var columnPoReceiveDtlList = [
        { name: 'ProjectNo', displayName: "Project No", width: "100" },
        { name: 'GenericStrength', displayName: "Generic Strength", width: "200" },
        { name: 'TherapeuticName', displayName: "Therapeutic Name", width: "200" },
        { name: 'DosageName', displayName: "Dosage Name", width: "200" },
       // { name: 'PoReceiveDate', displayName: "Po Receive Date", cellFilter: "FullDateTime", width: "100" },
        { name: 'CompanyName', displayName: "Company Name", width: "250" },
        { name: 'CompUnitName', displayName: "Comp Unit Name", width: "250" }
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
    };

    var columnRptlist = [
        { name: 'ID', visible: false },
        { name: 'ReportName', displayName: "Select Report" },
        { name: 'RptCode', visible: false }
    ];

    $scope.gridReportOptions = {
        enableFiltering: true,
        enableColumnResizing: true,
        columnDefs: columnRptlist,
        rowTemplate: rowRptTemplate()
    };

    $scope.rowDblClick = function (row) {
        //alert("Report Code: " + row.entity.RptCode);
        $scope.ReportName = row.entity.ReportName;
        $scope.ParameterFieldOperation();
    };
    $scope.ParameterFieldOperation = function () {
        if ($scope.ReportName === "Manufacturing Feasibility Study") {
            $scope.ManufacturingFeasibilityStudyClick();
        }
        else if ($scope.ReportName === "PO/PV batch Details") {
            $scope.POPVbatchDetailsClick();
        }
        else if ($scope.ReportName === "PO Receive Details") {
            $scope.POPVbatchDetailsClick();
        } else if ($scope.ReportName === "Formula Optimization Batch History") {
            $scope.isVisible = false;
            var src = "/FD/FDBatchTrial/frmRptFDBatchTrialHtry";
            var win = window.open(src, '_blank');
            win.focus();
        }
    };

    function rowRptTemplate() {
        return '<div ng-dblclick="grid.appScope.rowDblClick(row)" >' +
            '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div>' +
            '</div>';
    }

    $scope.GetReportsByForm = function () {
        $http({
            method: "POST",
            url: MyApp.rootPath + "RPTConf/GetReportByFormRole",
            data: { frmName: "frmFDRpt" }
        }).then(function (response) {
            $scope.gridReportOptions.data = response.data;
        }, function () {
            alert("Error Loading Category");
        });
    };

    $scope.GetReportsByForm();
});