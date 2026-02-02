app.controller("myCtrl", function ($scope, $http, $filter) {
    $scope.labelValue = "Project No";
    $scope.isRequired = '';
    $scope.isItemVisible = false;
    $scope.isVisible = true;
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
    //*****************************ActiveItemTypeList*******************************//
    $http({
        method: "GET",
        url: MyApp.rootPath + "ItemType/GetActiveItemTypeList"
    }).then(function (response) {
        $scope.ItemType = response.data;
    }, function () {
        toastr.warning("Error Occurred!");
    });
    //*****************************ActiveItemTypeList*******************************//

    $scope.ProjectClick = function () {
        $scope.isVisible = true;
        $scope.ReportData = "";
        $scope.labelValue = "Project No";
        $scope.isItemVisible = true;
        $scope.isRequired = 'required';
        $scope.ProjectDataShow = true;
    };
    $scope.GridReportClick = function (event) {
        $scope.isVisible = false;
        var src = event.defaultValue;
        var win = window.open(src, '_blank');
        win.focus();
    };
    $scope.SetItemTypeCode = function () {
        $scope.ItemTypeCode = $scope.frmCommonRpt.ItemType.selected;
    };

    $scope.GetReportData = function () {
        var fromDate = new Date($scope.FromDate.split("/").reverse().join("-"));
        var rptFromDate = fromDate.getDate() + '/' + (fromDate.getMonth() + 1) + '/' + fromDate.getFullYear();
        var toDate = new Date($scope.ToDate.split("/").reverse().join("-"));
        var rptToDate = toDate.getDate() + '/' + (toDate.getMonth() + 1) + '/' + toDate.getFullYear();

        //  var radioButton = $('input[name="ReportName"]:checked').val();
        if ($scope.ReportName === "Purchase Requisition") {
            $http({
                method: "POST",
                url: MyApp.rootPath + "CommonRpt/GetRequisitionProjectList",
                data: { ItemTypeCode: $scope.frmCommonRpt.ItemType.selected, FromDate: rptFromDate, ToDate: rptToDate, Department: $scope.SelectedDepartment }
            }).then(function (response) {
                if (response.data.length > 0) {
                    $('#MFReportModal').modal('show');
                    $scope.gridRQReportOptions.data = response.data;
                    var newObj = { "ProjectNo": "ALL", "GenericStrength": "ALL", "TherapeuticName": "ALL", "DosageName": "ALL" };
                    $scope.gridRQReportOptions.data.unshift(newObj);
                } else {
                    toastr.warning("No Data Found!");
                }
            }, function () {
                toastr.warning("Error Occurred");
            });
        } else {
            toastr.warning("Please Select a Report Type.");
        }
    };
    var rqColumnList = [
        { name: 'ProjectNo', displayName: "Project No", width: "100" },
        { name: 'GenericStrength', displayName: "Generic & Strength", width: "300" },
        { name: 'TherapeuticName', displayName: "Therapeutic Class", width: "250" },
        { name: 'DosageName', displayName: "Dosage Form", width: "250" }
    ];

    $scope.gridRQReportOptions = {
        enableFiltering: true,
        enableSorting: true,
        enableColumnResizing: true,
        paginationPageSizes: [8, 16, 24],
        paginationPageSize: 8,
        columnDefs: rqColumnList,
        rowTemplate: rowTemplateRQ()
    };

    function rowTemplateRQ() {
        return '<div ng-class="{ \'grey\':row.entity.ApprovedStatus!=undefiened }" ng-dblclick="grid.appScope.rowDblClickCompSearchRQ(row)" >' +
            '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    }

    $scope.rowDblClickCompSearchRQ = function (row) {
        $scope.ReportData = row.entity.ProjectNo;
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

    $scope.rowDblClickComp = function(row) {
        $scope.ReportData = row.entity.ProposalNo;
        $('#AllProposalModal').modal('hide');
    };

    $scope.Reset = function () {
        $(".btn-reset").each(function (i) {
            this.checked = false;
        });
        $scope.ReportData = "";
        $scope.frmCommonRpt.ItemType = undefined;
        $scope.FromDate = firstDay;
        $scope.ToDate = toDay;
        $scope.isRequired = '';
        $scope.isItemVisible = false;
        $scope.isVisible = true;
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
        $scope.ReportName = row.entity.ReportName;
        $scope.ParameterFieldOperation(row.entity.RptCode);
    };

    $scope.HideFieldForGridReport = function() {
        $scope.isItemVisible = false;
        $scope.companyDtls = false;
        $scope.ProjectDataShow = false;
    };

    $scope.ParameterFieldOperation = function(ReportCode) {
        if ($scope.ReportName === "Purchase Requisition") {
            $scope.ProjectClick();
        } else {
            var src;
            var win;
            if ($scope.ReportName === "Date Wise Launching Product") {
                $scope.isVisible = false;
                $scope.HideFieldForGridReport();
                src = ReportCode;
                win = window.open(src, '_blank');
                win.focus();
            } else if ($scope.ReportName === "Requisition Wise Sample Send Details") {
                $scope.isVisible = false;
                $scope.HideFieldForGridReport();
                src = ReportCode;
                win = window.open(src, '_blank');
                win.focus();
            } else if ($scope.ReportName === "Item Analysis Status Microbiology") {
                $scope.isVisible = false;
                $scope.HideFieldForGridReport();
                src = ReportCode;
                win = window.open(src, '_blank');
                win.focus();
            } else if ($scope.ReportName === "Item Analysis Status ADL-RM") {
                $scope.isVisible = false;
                $scope.HideFieldForGridReport();
                src = ReportCode;
                win = window.open(src, '_blank');
                win.focus();
            } else if ($scope.ReportName === "Receipe Approval Status") {
                $scope.isVisible = false;
                $scope.HideFieldForGridReport();
                src = ReportCode;
                win = window.open(src, '_blank');
                win.focus();
            } else if ($scope.ReportName === "Annexure Approval Status") {
                $scope.isVisible = false;
                src = ReportCode;
                $scope.HideFieldForGridReport();
                win = window.open(src, '_blank');
                win.focus();
            } else if ($scope.ReportName === "Dtl Sample Approval Status") {
                $scope.isVisible = false;
                src = ReportCode;
                $scope.HideFieldForGridReport();
                win = window.open(src, '_blank');
                win.focus();
            } else if ($scope.ReportName === "Brand Approval Status") {
                $scope.isVisible = false;
                $scope.HideFieldForGridReport();
                src = ReportCode;
                win = window.open(src, '_blank');
                win.focus();
            } else if ($scope.ReportName === "Price Approval Status") {
                $scope.isVisible = false;
                $scope.HideFieldForGridReport();
                src = ReportCode;
                win = window.open(src, '_blank');
                win.focus();
            } else if ($scope.ReportName === "Department Wise Complete Activity Details") {
                $scope.HideFieldForGridReport();
                $scope.isVisible = false;
                src = ReportCode;
                win = window.open(src, '_blank');
                win.focus();
            } else if ($scope.ReportName === "Stability Study") {
                $scope.HideFieldForGridReport();
                $scope.isVisible = false;
                src = ReportCode;
                win = window.open(src, '_blank');
                win.focus();
            } else if ($scope.ReportName === "Proposal Pending For Unit Selection") {
                $scope.isVisible = false;
                $scope.HideFieldForGridReport();
                src = ReportCode;
                win = window.open(src, '_blank');
                win.focus();
            } else if ($scope.ReportName === "Pending Project for Launching") {
                $scope.HideFieldForGridReport();
                $scope.isVisible = false;
                src = ReportCode;
                win = window.open(src, '_blank');
                win.focus();
            } else if ($scope.ReportName === "Summary Report") {
                $scope.HideFieldForGridReport();
                $scope.isVisible = false;
                src = ReportCode;
                win = window.open(src, '_blank');
                win.focus();
            } else if ($scope.ReportName === "RLD Requisition List") {
                $scope.HideFieldForGridReport();
                $scope.isVisible = false;
                src = ReportCode;
                win = window.open(src, '_blank');
                win.focus();
            } else {
                alert("Something went wrong");
            }
        }
    };

    function rowRptTemplate() {
        return '<div ng-dblclick="grid.appScope.rowDblClick(row)" >' +
            '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div>' +
            '</div>';
    }

    $scope.GetReportsByForm = function() {
        $http({
            method: "POST",
            url: MyApp.rootPath + "RPTConf/GetReportByFormRole",
            data: { frmName: "frmCommonRpt" }
        }).then(function(response) {
                $scope.gridReportOptions.data = response.data;
            },
            function() {
                alert("Error Loading Category");
            });
    };

    $scope.GetReportsByForm();
});