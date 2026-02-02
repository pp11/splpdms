app.controller("myCtrl", function ($scope, $http, $filter) {
    $scope.labelValue = "Proposal No";
    $scope.isVisible = true;
    $scope.FromDateShow = true;
    $scope.ToDateShow = true;
    var date = new Date();
    var firstDay = new Date(new Date().getFullYear(), 0, 1);
    firstDay = ('0' + firstDay.getDate()).slice(-2) + '/' + ('0' + (firstDay.getMonth() + 1)).slice(-2) + '/' + firstDay.getFullYear();
    var toDay = new Date();
    toDay = ('0' + toDay.getDate()).slice(-2) + '/' + ('0' + (toDay.getMonth() + 1)).slice(-2) + '/' + toDay.getFullYear();
    $scope.FromDate = firstDay;
    $scope.ToDate = toDay;
   
    //$scope.ProposalClick = function () {
    //    $scope.ReportData = "";
    //    $scope.labelValue = "Proposal No";
    //    $scope.isVisible = true;
    //    $scope.FromDateRequired = true;
    //    $scope.ToDateRequired = true;
    //    $scope.FromDateShow = true;
    //    $scope.ToDateShow = true;
    //};
    //$scope.ProjectClick = function () {
    //    $scope.ReportData = "";
    //    $scope.labelValue = "Project No";
    //    $scope.isVisible = true;
    //    $scope.FromDateRequired = true;
    //    $scope.ToDateRequired = true;
    //    $scope.FromDateShow = true;
    //    $scope.ToDateShow = true;
    //};
    $scope.Reset = function () {
        $scope.isVisible = true;
        $scope.GetReportsByForm();
        $scope.ReportData = "";
        $scope.FromDate = firstDay;
        $scope.ToDate = toDay;
        $scope.FromDateShow = true;
        $scope.ToDateShow = true;
        $scope.ReportName = "";
    };
    //$scope.GridReportClick = function (element) {
    //    $scope.isVisible = false;
    //    var src = element.defaultValue;
    //    var win = window.open(src, '_blank');
    //    win.focus();
    //};
    //$scope.MfrReportClick = function () {
    //    $scope.ReportData = "";
    //    $scope.labelValue = "Proposal No";
    //    $scope.isVisible = true;
    //    $scope.FromDateRequired = false;
    //    $scope.ToDateRequired = false;
    //    $scope.FromDateShow = false;
    //    $scope.ToDateShow = false;
    //};

    $scope.GetReportData = function () {
        // var radioButton = $('input[name="ReportName"]:checked').val();
        if ($scope.ReportName !== "MFR Report") {
            if ($scope.FromDate === "" || $scope.FromDate === undefined || $scope.ToDate === "" || $scope.ToDate === undefined) {
                toastr.warning("Please provide daterange!");
                return false;
            }
        }
        if ($scope.ReportName === "Product Proposal") {
            $http({
                method: "post",
                url: MyApp.rootPath + "IMDRpt/GetProductProposalList",
                data: { FromDate: $scope.FromDate, ToDate: $scope.ToDate }
            }).then(function (response) {
                if (response.data !== "") {
                    $('#NewProposalApprovbyCoordinatorModal').modal('show');
                    $scope.gridNewProposalApprovbyCoordinatorOptions.data = response.data;
                    var newobj = { "ProposalNo": "ALL", "ProposalDate": "ALL", "GenericStrength": "ALL", "DosageName": "ALL", "Indication": "ALL", "ApprovedStatus": "ALL" };
                    $scope.gridNewProposalApprovbyCoordinatorOptions.data.unshift(newobj);
                } else {
                    toastr.warning("No Data Found!");
                }
            }, function () {
                toastr.warning("Error Occurred");
            });
        }
        else if ($scope.ReportName === "Proposal Approval") {
            $http({
                method: "post",
                url: MyApp.rootPath + "IMDRpt/GetProjectApprovalList",
                data: { FromDate: $scope.FromDate, ToDate: $scope.ToDate }
            }).then(function (response) {
                if (response.data != "") {
                    $('#ProsalApprovalModal').modal('show');
                    $scope.gridProposalApprovalOptions.data = response.data;
                    var newobj = { "ProposalNo": "ALL", "GenericStrength": "ALL", "DosageName": "ALL", "ApprovalDate": "ALL" };
                    $scope.gridProposalApprovalOptions.data.unshift(newobj);
                } else {
                    toastr.warning("No Data Found!");
                }
            }, function () {
                toastr.warning("Error Occurred");
            });
        }
        else if ($scope.ReportName === "Gantt Chart") {
            $http({
                method: "post",
                url: MyApp.rootPath + "IMDRpt/GetGanttChartList",
                data: { FromDate: $scope.FromDate, ToDate: $scope.ToDate }
            }).then(function (response) {
                if (response.data.data.length > 0) {
                    $('#GanttChartModal').modal('show');
                    $scope.gridGanttChartOptions.data = response.data.data;
                } else {
                    toastr.warning("No Data Found!");
                }
            },
                function (response) {
                    toastr.warning("Error Occurred");
                });
        }
        else if ($scope.ReportName === "Product Brief") {
            $http({
                method: "post",
                url: MyApp.rootPath + "IMDRpt/GetProjectBriefList",
                data: { FromDate: $scope.FromDate, ToDate: $scope.ToDate }
            }).then(function (response) {
                if (response.data != "") {
                    $('#ProjectBriefListModal').modal('show');
                    $scope.gridProjectBriefListOptions.data = response.data;
                    var newobj = { "ProposalNo": "ALL", "ProjectNo": "ALL", "GenericStrength": "ALL", "DosageName": "ALL", "ProposalDate": "ALL", "AdditionalItem": "ALL" };
                    $scope.gridProjectBriefListOptions.data.unshift(newobj);
                } else {
                    toastr.warning("No Data Found!");
                }
            }, function (response) {
                toastr.warning("Error Occurred!");
            });
        }
        else if ($scope.ReportName === "Project wise Employee Assignment") {
            $http({
                method: "GET",
                url: MyApp.rootPath + "IMDRpt/GetMappingList",
            }).then(function (response) {
                if (response.data.length > 0) {
                    $('#ProjectMappingListModal').modal('show');
                    $scope.gridProjectMappingListOptions.data = response.data;
                } else {
                    toastr.warning("No Data Found!");
                }
            }, function () {
                toastr.warning("Error Occurred!");
            });
        }
        else if ($scope.ReportName === "MFR Report") {
            $http({
                method: "GET",
                url: MyApp.rootPath + "IMDRpt/GetMFRList",
            }).then(function (response) {
                if (response.data.length > 0) {
                    $('#MFRReportModal').modal('show');
                    $scope.gridMFRReportOptions.data = response.data;
                } else {
                    toastr.warning("No Data Found!");
                }
            }, function () {
                toastr.warning("Error Occurred!");
            });
        }
        else {
            toastr.warning("Please Select a Report Options.");
        }
    };

    var columnNewProposalApprovbyCoordinatorList = [
        { name: 'ProposalNo', displayName: "Proposal No", width: "200" },       
        { name: 'GenericStrength', displayName: "Generic & Strength", width: "300" },
        { name: 'DosageName', displayName: "Dosage Form", width: "200" },
        { name: 'ProposalDate', displayName: "Proposal Date", cellFilter: "FullDateTime", width: "200" },
       
    ];

    $scope.gridNewProposalApprovbyCoordinatorOptions = {
        enableFiltering: true,
        enableSorting: true,
        enableColumnResizing: true,
        paginationPageSizes: [8, 16, 24],
        paginationPageSize: 8,
        columnDefs: columnNewProposalApprovbyCoordinatorList,
        rowTemplate: rowTemplate()
    };
    function rowTemplate() {
        return '<div ng-class="{ \'grey\':row.entity.ApprovedStatus===\'OnHold\' }" ng-dblclick="grid.appScope.rowDblClickComp(row)" >' +
            '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    }
    $scope.rowDblClickComp = function (row) {
        $scope.ReportData = row.entity.ProposalNo;
        $('#NewProposalApprovbyCoordinatorModal').modal('hide');
    };
    var columnNewProposalApprovalList = [
        { name: 'ProposalNo', displayName: "Proposal No", width: "200" },
        { name: 'GenericStrength', displayName: "Generic & Strength", width: "300" },
        { name: 'DosageName', displayName: "Dosage Form", width: "200" },
        { name: 'ApprovalDate', displayName: "Approval Date", cellFilter: "FullDateTime", width: "200" }
    ];

    $scope.gridProposalApprovalOptions = {
        enableFiltering: true,
        enableSorting: true,
        enableColumnResizing: true,
        paginationPageSizes: [8, 16, 24],
        paginationPageSize: 8,
        columnDefs: columnNewProposalApprovalList,
        rowTemplate: rowProposalApprovalTemplate()
    };
    function rowProposalApprovalTemplate() {
        return '<div ng-class="{ \'grey\':row.entity.ApprovedStatus===\'OnHold\' }" ng-dblclick="grid.appScope.rowProposalApprovalDblClickComp(row)" >' +
            '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    }
    $scope.rowProposalApprovalDblClickComp = function (row) {
        $scope.ReportData = row.entity.ProposalNo;
        $('#ProsalApprovalModalClose').click();
    };

    var columnGanttChartList = [
        { name: 'ProjectNo', displayName: "Project No", width: "150" },
        { name: 'GenericStrength', displayName: "Generic & Strength", width: "350" },
        { name: 'DosageName', displayName: "Dosage Form", width: "200" },
        { name: 'PreparedBy', displayName: "Raised By", width: "150" },
        //{ name: 'ApprovalDate', displayName: "Approval Date", cellFilter: "FullDateTime", width: "170" }
    ];

    $scope.gridGanttChartOptions = {
        enableFiltering: true,
        enableSorting: true,
        enableColumnResizing: true,
        paginationPageSizes: [8, 16, 24],
        paginationPageSize: 8,
        columnDefs: columnGanttChartList,
        rowTemplate: rowGanttChartTemplate()
    };

    function rowGanttChartTemplate() {
        return '<div  ng-dblclick="grid.appScope.rowGanttChartDblClickComp(row)" >' +
            '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    }
    $scope.rowGanttChartDblClickComp = function (row) {
        $scope.ReportData = row.entity.ProjectNo;
        $('#GanttChartModal').modal('hide');
    }

    var columnProjectBriefList = [
        { name: 'ProposalNo', displayName: "Proposal No", width: "100" ,visible:false},
        { name: 'ProjectNo', displayName: "Project No", width: "200" },
        { name: 'GenericStrength', displayName: "Generic & Strength", width: "300" },
        { name: 'DosageName', displayName: "Dosage Form", width: "200" },
        { name: 'ProposalDate', displayName: "Proposal Date", cellFilter: "FullDateTime", width: "200" }
    ];

    $scope.gridProjectBriefListOptions = {
        enableFiltering: true,
        enableSorting: true,
        enableColumnResizing: true,
        paginationPageSizes: [8, 16, 24],
        paginationPageSize: 8,
        columnDefs: columnProjectBriefList,
        rowTemplate: rowBriefTemplateSearch()
    };

    function rowBriefTemplateSearch() {
        return '<div ng-class="{ \'grey\':row.entity.ApprovedStatus!=undefiened }" ng-dblclick="grid.appScope.rowDblBriefSearchClickComp(row)" >' +
            '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    }

    $scope.rowDblBriefSearchClickComp = function (row) {
        $scope.ReportData = row.entity.ProjectNo;
        $('#ProjectBriefListModal').modal('hide');
    };

    var columnProjecMappingtList = [
        { name: 'ProposalNo', displayName: "Proposal No", width: "150" },
        { name: 'ProposalDate', displayName: "Proposal Date", cellFilter: "FullDateTime", width: "150" },
        { name: 'ProjectNo', displayName: "Project No", width: "150" },
        { name: 'GenericStrength', displayName: "Generic & Strength", width: "280" },
        { name: 'DosageName', displayName: "Dosage Form", width: "120" },
        { name: 'CompanyCode', displayName: "Company Code", visible: false },
        { name: 'CompUnitCode', displayName: "Unit Code", visible: false },
        { name: 'CompanyName', displayName: "Company Name", visible: false },
        { name: 'CompUnitName', displayName: "Unit Name", visible: false }
    ];

    $scope.gridProjectMappingListOptions = {
        enableFiltering: true,
        enableSorting: true,
        enableColumnResizing: true,
        columnDefs: columnProjecMappingtList,
        rowTemplate: rowTemplateSearch()
    };

    function rowTemplateSearch() {
        return '<div ng-class="{ \'grey\':row.entity.ApprovedStatus!=undefiened }" ng-dblclick="grid.appScope.rowDblClickCompSearch(row)" >' +
            '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    }

    $scope.rowDblClickCompSearch = function (row) {
        $scope.ReportData = row.entity.ProjectNo;
        $('#ProjectMappingListModal').modal('hide');
    };
    var columnMFRList = [
        { name: 'ProposalNo', displayName: "Proposal No", width: "150" },
        { name: 'GenericStrength', displayName: "Generic & Strength", width: "200" },
        { name: 'DosageName', displayName: "Dosage Form", width: "200" },
        { name: 'TherapeuticName', displayName: "Therapeutic Class", width: "200" },
        { name: 'CompanyName', displayName: "Company", width: "200" },
        { name: 'CompUnitName', displayName: "Company Unit", width: "200" },
    ];

    $scope.gridMFRReportOptions = {
        enableFiltering: true,
        enableSorting: true,
        enableColumnResizing: true,
        columnDefs: columnMFRList,
        rowTemplate: rowTemplateMFRList()
    };

    function rowTemplateMFRList() {
        return '<div ng-class="{ \'grey\':row.entity.ApprovedStatus!=undefiened }" ng-dblclick="grid.appScope.rowDblClickCompMFRList(row)" >' +
            '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    }

    $scope.rowDblClickCompMFRList = function (row) {
        $scope.ReportData = row.entity.ProposalNo;
        $('#MFRReportModalClose').click();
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
        if ($scope.ReportName == "Product Proposal") {
            $scope.ReportData = "";
            $scope.labelValue = "Proposal No";
            $scope.isVisible = true;
            $scope.FromDateRequired = true;
            $scope.ToDateRequired = true;
            $scope.FromDateShow = true;
            $scope.ToDateShow = true;
        }
        else if ($scope.ReportName == "Proposal Approval") {
            $scope.ReportData = "";
            $scope.labelValue = "Proposal No";
            $scope.isVisible = true;
            $scope.FromDateRequired = true;
            $scope.ToDateRequired = true;
            $scope.FromDateShow = true;
            $scope.ToDateShow = true;
        }
        else if ($scope.ReportName == "Gantt Chart") {
            $scope.ReportData = "";
            $scope.labelValue = "Project No";
            $scope.isVisible = true;
            $scope.FromDateRequired = true;
            $scope.ToDateRequired = true;
            $scope.FromDateShow = true;
            $scope.ToDateShow = true;
        }
        else if ($scope.ReportName == "Product Brief") {
            $scope.ReportData = "";
            $scope.labelValue = "Project No";
            $scope.isVisible = true;
            $scope.FromDateRequired = true;
            $scope.ToDateRequired = true;
            $scope.FromDateShow = true;
            $scope.ToDateShow = true;
        }
        else if ($scope.ReportName == "Primary Packaging") {
            $scope.isVisible = false;
            var src = "/IMD/PrimaryPackaging/frmRptPrimaryPackaging";
            var win = window.open(src, '_blank');
            win.focus();
        }
        else if ($scope.ReportName == "Gantt Chart Tabular") {
            $scope.isVisible = false;
            var src = "/IMD/GanttChart/frmRptGanttChart";
            var win = window.open(src, '_blank');
            win.focus();
        }
        else if ($scope.ReportName == "MFR Report") {
            $scope.isVisible = false;
            var src = "/IMD/IMDRpt/frmMFRRptHTML";
            var win = window.open(src, '_blank');
            win.focus();
            //$scope.isVisible = false;
            //alert("Report Not Initiated");
            //$scope.ReportData = "";
            //$scope.labelValue = "Proposal No";
           
            //$scope.FromDateRequired = false;
            //$scope.ToDateRequired = false;
            //$scope.FromDateShow = false;
            //$scope.ToDateShow = false;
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
            data: { frmName: "frmIMDRpt" }
        }).then(function (response) {
            $scope.gridReportOptions.data = response.data;
        }, function () {
            alert("Error Loading Category");
        });
    }

    $scope.GetReportsByForm();
});