app.controller("myCtrl", function ($scope, $http, $filter, $window, $timeout) {
    // $scope.EventPerm(55);
    $timeout(function () {
        $scope.EventPerm($scope.frmProductBriefApproval.Department == "PMD" ? 55 : $scope.frmProductBriefApproval.Department == "IMD" ? 213 : 0);
    }, 10);

    $scope.isDisable = false;
    $scope.btnSaveValue = "Save";
    $scope.ProposalDate = $.datepicker.formatDate('dd/mm/yy', new Date());
    $scope.ApprovalDate = $.datepicker.formatDate('dd/mm/yy', new Date());

    $scope.GetProjectList = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "ProductBriefApproval/GetProjectList",
            params: { department: $scope.frmProductBriefApproval.Department }
        }).then(function (response) {
            if (response.data.length > 0) {
                $('#ProjectListModal').modal('show');
                $scope.gridProjectListOptions.data = response.data;
            } else {
                toastr.warning("No Data Found!");
            }
        }, function () {
            toastr.warning("Error Occurred!");
        });
    }

    var columnProjectList = [

        { name: 'ProposalNo', displayName: "Proposal No", width: "150" },
        { name: 'ProductBriefID', displayName: "ProductBriefID", visible: false },
        { name: 'ProjectNo', displayName: "Project No", width: "150" },
        { name: 'GenericStrength', displayName: "Generic & Strength", width: "250" },
        { name: 'DosageName', displayName: "Dosage Form", width: "220" },
        { name: 'ProposedBy', displayName: "ProposedBy", visible: false },
        { name: 'ProposalDate', displayName: "Proposal Date", cellFilter: "FullDateTime", width: "120" }
    ];

    $scope.gridProjectListOptions = {
        enableFiltering: true,
        enableSorting: true,
        enableColumnResizing: true,
        paginationPageSizes: [8, 16, 24],
        paginationPageSize: 8,
        columnDefs: columnProjectList,
        rowTemplate: rowTemplate()
    };

    function rowTemplate() {
        return '<div ng-class="{ \'grey\':row.entity.ApprovedStatus!=undefiened }" ng-dblclick="grid.appScope.rowDblClickComp(row)" >' +
            '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    }
    $scope.rowDblClickComp = function (row) {
        $scope.Reset();
        $scope.ProposalNo = row.entity.ProposalNo;
        $scope.ProductBriefID = row.entity.ProductBriefID;
        $scope.ProjectNo = row.entity.ProjectNo;
        $scope.GenericStrength = row.entity.GenericStrength;
        $scope.DosageForm = row.entity.DosageName;
        $scope.ProposalDate = $filter('FullDateTime')(row.entity.ProposalDate);

        $('#ProjectListModal').modal('hide');
    };

    $scope.Reset = function () {
        $scope.uiID = "";
        $scope.uiCode = "";
        $scope.ProposalNo = "";
        $scope.GenericStrength = "";
        $scope.DosageForm = "";
        $scope.ProjectNo = "";
        $scope.Comments = "";
        $scope.ApprovalStatus = "";
        $scope.ProposalDate = $.datepicker.formatDate('dd/mm/yy', new Date());
        $scope.ApprovalDate = $.datepicker.formatDate('dd/mm/yy', new Date());
        $scope.isDisable = false;
        $scope.btnSaveValue = "Save";
    }

    $scope.SaveData = function () {
        $scope.SaveDb = {};

        $scope.SaveDb.ProductBriefID = $scope.ProductBriefID;
        $scope.SaveDb.ProductBriefApprovalID = $scope.uiID;
        $scope.SaveDb.Department = $scope.frmProductBriefApproval.Department;
        $scope.SaveDb.ProjectNo = $scope.ProjectNo;
        $scope.SaveDb.ApprovalStatus = $scope.ApprovalStatus;
        $scope.SaveDb.Comments = $scope.Comments;

        $http({
            method: "POST",
            url: MyApp.rootPath + "ProductBriefApproval/InsertOrUpdateProductBriefApproval",
            data: { mst: $scope.SaveDb, formName: $scope.FormTitle, deptName: $scope.MenuName }
        }).then(function (response) {
            if (response.data.Status === "Yes") {
                OperationMsg(response.data.Mode);
            } else {
                toastr.error("Failed!");
            }
        }, function () {
            toastr.warning("Error Occurred!");
        });
    }

    $scope.GetBriefApprovalList = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "ProductBriefApproval/GetBriefApprovalList",
            params: { department: $scope.frmProductBriefApproval.Department }
        }).then(function (response) {
            if (response.data.length > 0) {
                $('#ProjectBriefListModal').modal('show');
                $scope.gridProjectBriefListOptions.data = response.data;
            } else {
                toastr.warning("No Data Found!");
            }
        }, function () {
            toastr.warning("Error Occurred!");
        });
    }

    var columnProjectBriefList = [
        { name: 'ProductBriefApprovalID', displayName: "ProductBriefID", visible: false },
        { name: 'ProposalNo', displayName: "Proposal No", width: "100" },
        { name: 'ProductBriefID', displayName: "ProductBriefID", visible: false },
        { name: 'ProjectNo', displayName: "Project No", width: "100" },
        { name: 'GenericStrength', displayName: "Generic & Strength", width: "250" },
        { name: 'DosageName', displayName: "Dosage Form", width: "250" },
        { name: 'ProposalDate', displayName: "Proposal Date", cellFilter: "FullDateTime", visible: false },
        { name: 'ApprovalStatus', displayName: "Approval Status", width: "100" },
        { name: 'Comments', displayName: "Comments", visible: false },
        { name: 'GanttChartMstID', displayName: "GanttChartMstID", visible: false },
        { name: 'ApprovalDate', displayName: "Approval Date", cellFilter: "FullDateTime", width: "100" }
    ];

    $scope.gridProjectBriefListOptions = {
        enableFiltering: true,
        enableSorting: true,
        enableColumnResizing: true,
        paginationPageSizes: [8, 16, 24],
        paginationPageSize: 8,
        columnDefs: columnProjectBriefList,
        rowTemplate: rowTemplateSearch()
    };

    function rowTemplateSearch() {
        return '<div ng-class="{ \'grey\':row.entity.ApprovedStatus!=undefiened }" ng-dblclick="grid.appScope.rowDblClickSearchComp(row)" >' +
            '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    }
    $scope.rowDblClickSearchComp = function (row) {
        $scope.Reset();
        $scope.uiID = row.entity.ProductBriefApprovalID;
        $scope.ProposalNo = row.entity.ProposalNo;
        $scope.ProductBriefID = row.entity.ProductBriefID;
        $scope.ProjectNo = row.entity.ProjectNo;
        $scope.GenericStrength = row.entity.GenericStrength;
        $scope.DosageForm = row.entity.DosageName;
        $scope.ProposalDate = $filter('FullDateTime')(row.entity.ProposalDate);
        $scope.Comments = row.entity.Comments;
        $scope.ApprovalStatus = row.entity.ApprovalStatus;
        $scope.ApprovalDate = $filter('FullDateTime')(row.entity.ApprovalDate);
        if (row.entity.GanttChartMstID === "" || row.entity.GanttChartMstID === undefined || row.entity.GanttChartMstID === null) {
            $scope.isDisable = false;
            $scope.btnSaveValue = "Save";
        } else {
            $scope.isDisable = true;
            $scope.btnSaveValue = "Save";
        }
        $('#ProjectBriefListModal').modal('hide');
    };
    $scope.GetBriefRPT = function () {
        $window.open("GetBriefReport?ProjectNo=" + $scope.ProjectNo + "", "_blank");
    };
});