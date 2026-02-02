app.controller("myCtrl", function ($scope, $http, $filter) {
    $scope.labelValue = "Project No";
    $scope.companyDtls = true;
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
    //};
    //////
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
        $scope.ReportData = "";
        $http({
            method: "POST",
            url: MyApp.rootPath + "CompUnitInfo/GetUnitByCompany",
            data: { CompCode: $scope.CompanyCode }
        }).then(function (response) {
            $scope.unitListCombo = response.data;
            $scope.SelComCode = $scope.CompanyCode;
        }, function () {
            alert("Error Loading Category");
        });
    };
    $scope.GetCompanyUnitCode = function () {
        $scope.SelComUnitCode = $scope.CompUnitCode;
    };
    //
    //$scope.ProjectClick = function () {
    //    $scope.ReportData = "";
    //    $scope.labelValue = "Project No";
    //};
    //testtest
    $scope.Reset = function () {
        $(".r").each(function (i) {
            this.checked = false;
        });
        $scope.FromDate = firstDay;
        $scope.ToDate = toDay;
        $scope.ReportData = "";
        $scope.GetReportsByForm();
        $scope.ReportName="";
    };
    $scope.GetReportData = function () {
        if ($scope.FromDate == "" || $scope.FromDate == undefined || $scope.ToDate == "" || $scope.ToDate == undefined) {
            toastr.warning("Please provide daterange!");
            return false;
        }
        var fromDate = new Date($scope.FromDate.split("/").reverse().join("-"));
        var rptFromDate = fromDate.getDate() + '/' + (fromDate.getMonth() + 1) + '/' + fromDate.getFullYear();
        var toDate = new Date($scope.ToDate.split("/").reverse().join("-"));
        var rptToDate = toDate.getDate() + '/' + (toDate.getMonth() + 1) + '/' + toDate.getFullYear();
        //  var radioButton = $('input[name="ReportName"]:checked').val();
        if ($scope.ReportName === "QA Logbook") {//added all
            $http({
                method: "POST",
                url: MyApp.rootPath + "QARpt/GetProjectList",
                data: { FromDate: rptFromDate, ToDate: rptToDate, CompanyCode: $scope.SelComCode, CompanyUnitCode: $scope.SelComUnitCode }
            }).then(function (response) {
                if (response.data != "") {
                    $('#ProjectModal').modal('show');
                    $scope.gridProjectOptions.data = response.data;
                    var newobj = { "ProjectNo": "ALL", "GenericStrength": "ALL", "TherapeuticName": "ALL", "DosageName": "ALL" };
                    $scope.gridProjectOptions.data.unshift(newobj);
                } else {
                    toastr.warning("No Data Found!");
                }
            }, function () {
                toastr.warning("Error Occurred");
            });
        }
        else {
            toastr.warning("Please Select a Report Options.");
        }
    };

    var columnProjectList = [

        { name: 'Department', displayName: "Department", width: "100" },
        { name: 'ProjectNo', displayName: "Project No", width: "100" },
        //{ name: 'RequisitionNo', displayName: "Requisition No", width: "100" },
        { name: 'GenericStrength', displayName: "Generic & Strength", width: "300" },
        { name: 'TherapeuticName', displayName: "Therapeutic Class", width: "250" },
        { name: 'DosageName', displayName: "Dosage Form", width: "250" }

    ];

    $scope.gridProjectOptions = {
        enableFiltering: true,
        enableSorting: true,
        enableColumnResizing: true,
        paginationPageSizes: [8, 16, 24],
        paginationPageSize: 8,
        columnDefs: columnProjectList,
        rowTemplate: rowTemplate()
    };
    function rowTemplate() {
        return '<div ng-class="{ \'grey\':row.entity.ApprovedStatus===\'OnHold\' }" ng-dblclick="grid.appScope.rowDblClickComp(row)" >' +
            '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    }
    $scope.rowDblClickComp = function (row) {
        $scope.ReportData = row.entity.ProjectNo;
        $('#ProjectModal').modal('hide');
    };

    var columnGanttChartList = [
        { name: 'GanttChartMstID', displayName: "GanttChartMstID", visible: false },
        { name: 'Department', displayName: "Department", width: "100" },
        { name: 'ProjectNo', displayName: "Project No", width: "100" },
        { name: 'GenericStrength', displayName: "Generic & Strength", width: "300" },
        { name: 'DosageName', displayName: "Dosage Form", width: "250" },
        { name: 'NarcoticStatus', displayName: "NarcoticStatus", visible: false },
        { name: 'RmProcurement', displayName: "RmProcurement", cellFilter: "FullDateTime", visible: false },
        { name: 'Specification', displayName: "Specification", cellFilter: "FullDateTime", visible: false },
        { name: 'TentativeLaunchingDate', displayName: "TentativeLaunchingDate", cellFilter: "FullDateTime", visible: false },
        { name: 'Remarks', displayName: "Remarks", visible: false },
        { name: 'PreparedBy', displayName: "PreparedByComments", visible: false },
        { name: 'ProposalDate', displayName: "Remarks", visible: false },
        { name: 'ApprovalStatus', displayName: "Approval Status", width: "200" },
        { name: 'ApprovalDate', displayName: "Approval Date", cellFilter: "FullDateTime", width: "100" }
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
        { name: 'ProductBriefID', visible: false },
        { name: 'Department', displayName: "Department", width: "100" },
        { name: 'ProposalNo', displayName: "Proposal No", width: "100" },
        { name: 'ProjectNo', displayName: "Project No", width: "120" },
        { name: 'GenericStrength', displayName: "Generic & Strength", width: "300" },
        //{ name: 'ProposalID', displayName: "ProposalID", visible: false },

        { name: 'DosageName', displayName: "Dosage Form", width: "250" },
        //{ name: 'ProposedBy', displayName: "ProposedBy", visible: false },
        { name: 'ProposalDate', displayName: "Proposal Date", cellFilter: "FullDateTime", width: "100" },
        { name: 'AdditionalItem', displayName: "AdditionalItem", visible: false },
        { name: 'Caps', displayName: "Caps", visible: false },
        { name: 'ColorContainer', displayName: "ColorContainer", visible: false },
        { name: 'ColorProdDescription', displayName: "ColorProdDescription", visible: false },
        { name: 'DosageFormCode', displayName: "DosageFormCode", visible: false },
        { name: 'Flavour', displayName: "Flavour", visible: false },
        { name: 'FormPrimaryPkg', displayName: "FormPrimaryPkg", visible: false },
        { name: 'InnerCarton', displayName: "InnerCarton", visible: false },
        { name: 'InsertDS', displayName: "InsertDS", visible: false },
        { name: 'Leaflet', displayName: "Leaflet", visible: false },
        { name: 'Lebel', displayName: "Lebel", visible: false },
        { name: 'Material', displayName: "Material", visible: false },
        { name: 'OtherContainer', displayName: "OtherContainer", visible: false },
        { name: 'OtherPriPackaging', displayName: "OtherPriPackaging", visible: false },
        { name: 'OtherProdDescription', displayName: "OtherProdDescription", visible: false },
        { name: 'OtherSecPackaging', displayName: "OtherSecPackaging", visible: false },
        { name: 'OuterCarton', displayName: "OuterCarton", visible: false },
        { name: 'Printing', displayName: "Printing", visible: false },
        { name: 'ProductBriefApprovals', displayName: "ProductBriefApprovals", visible: false },
        { name: 'ProposedBrandName', displayName: "ProposedBrandName", visible: false },
        { name: 'ShapeSize', displayName: "ShapeSize", visible: false },
        { name: 'SizeVolumn', displayName: "SizeVolumn", visible: false },
        { name: 'Type', displayName: "Type", visible: false }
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
        { name: 'Department', displayName: "Department", width: "100" },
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
        if ($scope.ReportName == "QA Logbook") {
            //$scope.ProposalClick();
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
            data: { frmName: "frmQARpt" }
        }).then(function (response) {
            $scope.gridReportOptions.data = response.data;
        }, function () {
            alert("Error Loading Category");
        });
    }

    $scope.GetReportsByForm();
});