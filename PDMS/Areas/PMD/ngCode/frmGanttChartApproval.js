app.controller("GanttChartApprovalCtrl", function ($scope, $http, $filter, $timeout) {
    //$scope.EventPerm(53);
    $timeout(function () {
        $scope.EventPerm($scope.frmGanttChartApproval.Department == "PMD" ? 53 : $scope.frmGanttChartApproval.Department == "IMD" ? 211 : 0);
    }, 10);

    // $scope.isDisable = false;
    $scope.btnSaveValue = "Save";

    $scope.GanttChartApprovalDate = $.datepicker.formatDate('dd/mm/yy', new Date());
    $scope.ApprovalDate = $.datepicker.formatDate('dd/mm/yy', new Date());
    $scope.TentativeLaunchingDate = $.datepicker.formatDate('dd/mm/yy', new Date());
    var index = null;

    //*******Project List Detail************

    $scope.GetProjectList = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "GanttChartApproval/GetProjectList",
            params: { department: $scope.frmGanttChartApproval.Department }
        }).then(function (response) {
            if (response.data.length > 0) {
                $('#AllProposalModal').modal('show');
                $scope.gridAllProposalOptions.data = response.data;
            } else {
                toastr.warning("No Data Found!");
            }
        },
            function () {
                toastr.warning("Error Occurred");
            });
    }
    //*******Gantt Chart Detail************

    $scope.GetGanttChartApprovalList = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "GanttChartApproval/GetGanttChartApprovalList",
            params: { department: $scope.frmGanttChartApproval.Department }
        }).then(function (response) {
            if (response.data.length > 0) {
                $('#GanttChartApprovalModal').modal('show');
                $scope.gridGanttChartApprovalOptions.data = response.data;
            } else {
                toastr.warning("No Data Found!");
            }
        },
            function () {
                toastr.warning("Error Occurred");
            });
    }

    //***********all proposal grid*********************
    var columnAllProposalList = [

        { name: 'GanttChartMstID', displayName: "GanttChartApprovalMstID", visible: false },
        // { name: 'GanttChartApprovalID', displayName: "GanttChartApprovalID", visible: false },
        { name: 'ProjectNo', displayName: "Project No", width: "150" },

        { name: 'GenericStrength', displayName: "Generic & Strength", width: "400" },
        { name: 'DosageName', displayName: "Dosage Form", width: "350" },

        { name: 'ApprovalStatus', displayName: "ApprovalStatus", visible: false },
        { name: 'ApprovalDate', displayName: "ApprovalDate", cellFilter: "FullDateTime", visible: false },
        { name: 'Comments', displayName: "Comments", cellFilter: "FullDateTime", visible: false },
        //{ name: 'Specification', displayName: "Specification", cellFilter: "FullDateTime", visible: false },
        //{ name: 'TentativeLaunchingDate', displayName: "TentativeLaunchingDate", cellFilter: "FullDateTime", visible: false },
        { name: 'Remarks', displayName: "Remarks", visible: false },
        { name: 'PreparedBy', displayName: "PreparedByComments", visible: false },
        { name: 'ProposalDate', displayName: "Remarks", cellFilter: "FullDateTime", visible: false }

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
        $scope.Reset();
        $scope.ProjectNo = row.entity.ProjectNo;
        $scope.GenericStrength = row.entity.GenericStrength;
        $scope.DosageName = row.entity.DosageName;

        $scope.uiID = row.entity.GanttChartMstID;

        $scope.Remarks = row.entity.Remarks;
        //if (row.entity.GanttChartApprovalID != undefined)
        //{
        $scope.uiCode = "";
        $scope.ApprovalStatus = "";
        $scope.ApprovalDate = $.datepicker.formatDate('dd-mm-yy', new Date());
        $scope.Comments = "";
        // }

        //$scope.uiCode = row.entity.MfrNo;
        //$scope.btnSaveValue = "Update";

        $scope.PreparedBy = row.entity.PreparedBy;
        $scope.PreparedDate = $filter('FullDateTime')(row.entity.ProposalDate);

        $('#AllProposalModal').modal('hide');
    }

    //***********gantt Chart Approval grid*********************
    var columnGanttChartApprovalList = [

        { name: 'GanttChartMstID', displayName: "GanttChartApprovalMstID", visible: false },
        { name: 'GanttChartApprovalID', displayName: "GanttChartApprovalID", visible: false },
        { name: 'ProjectNo', displayName: "Project No", width: "120" },

        { name: 'GenericStrength', displayName: "Generic & Strength", width: "300" },
        { name: 'DosageName', displayName: "Dosage Form", width: "250" },

        { name: 'ApprovalStatus', displayName: " Status", width: "100" },
        { name: 'ApprovalDate', displayName: " Date", cellFilter: "FullDateTime", width: "100" },
        { name: 'Comments', displayName: "Comments", visible: false },
        //{ name: 'Specification', displayName: "Specification", cellFilter: "FullDateTime", visible: false },
        //{ name: 'TentativeLaunchingDate', displayName: "TentativeLaunchingDate", cellFilter: "FullDateTime", visible: false },
        { name: 'Remarks', displayName: "Remarks", visible: false },
        { name: 'InformProjectItemMstID', displayName: "InformProjectItemMstID", visible: false },
        { name: 'PreparedBy', displayName: "PreparedByComments", visible: false },
        { name: 'ProposalDate', displayName: "Remarks", cellFilter: "FullDateTime", visible: false }

    ];

    $scope.gridGanttChartApprovalOptions = {
        enableFiltering: true,
        enableSorting: true,
        enableColumnResizing: true,
        paginationPageSizes: [8, 16, 24],
        paginationPageSize: 8,
        columnDefs: columnGanttChartApprovalList,
        rowTemplate: rowGanttChartApprovalTemplate()
    };

    function rowGanttChartApprovalTemplate() {
        return '<div  ng-dblclick="grid.appScope.rowGanttChartApprovalDblClickComp(row)" >' +
            '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    }
    $scope.rowGanttChartApprovalDblClickComp = function (row) {
        $scope.Reset();
        $scope.ProjectNo = row.entity.ProjectNo;
        $scope.GenericStrength = row.entity.GenericStrength;
        $scope.DosageName = row.entity.DosageName;

        $scope.uiID = row.entity.GanttChartMstID;

        $scope.Remarks = row.entity.Remarks;
        if (row.entity.GanttChartApprovalID != undefined) {
            $scope.uiCode = row.entity.GanttChartApprovalID;
            $scope.ApprovalStatus = row.entity.ApprovalStatus;
            $scope.ApprovalDate = $filter('FullDateTime')(row.entity.ApprovalDate);
            $scope.Comments = row.entity.Comments;
        }

        if (row.entity.InformProjectItemMstID === ""
            || row.entity.InformProjectItemMstID === undefined
            || row.entity.InformProjectItemMstID === null
        ) {
            $scope.isDisable = false;
            $scope.btnSaveValue = "Save";
        } else {
            $scope.isDisable = true;
            $scope.btnSaveValue = "Save";
        }

        $scope.PreparedBy = row.entity.PreparedBy;
        $scope.PreparedDate = $filter('FullDateTime')(row.entity.ProposalDate);

        //$scope.btnSaveValue = "Update";

        $('#GanttChartApprovalModal').modal('hide');
    }

    //******** Save Data***********************

    $scope.SaveData = function () {
        //alert($scope.EndDate);

        $scope.GanttChartApprovalDB = {};
        $scope.GanttChartApprovalDB.GanttChartlMstID = $scope.uiID;
        $scope.GanttChartApprovalDB.Department = $scope.frmGanttChartApproval.Department;
        $scope.GanttChartApprovalDB.GanttChartApprovalID = $scope.uiCode;
        $scope.GanttChartApprovalDB.GanttChartID = $scope.uiID;
        $scope.GanttChartApprovalDB.ApprovalStatus = $scope.ApprovalStatus;
        $scope.GanttChartApprovalDB.Comments = $scope.Comments;
        $scope.GanttChartApprovalDB.GanttChartApprovalID = $scope.uiCode;

        $http({
            method: "post",
            url: MyApp.rootPath + "GanttChartApproval/InsertOrUpdateGanttChartApprovalMST",
            datatype: "json",
            //data: { proposalMst: $scope.SaveDb, proposalMarketBdDtl: existingProductData, proposalReferenceDtl: referenceProductData }
            data: { ganttChartApprovalMStDb: $scope.GanttChartApprovalDB, projectNo: $scope.ProjectNo, formName: $scope.FormTitle, deptName: $scope.MenuName }
        }).then(function (response) {
            if (response.data.Status == "Yes") {
                OperationMsg(response.data.Mode);
                //$scope.uiCode = response.data.Code;
                $scope.uiCode = response.data.Code;
                //$scope.uiCode = response.data.Code;
                //$scope.btnSaveValue = "Update";
                //$scope.isDisabled = true;
            } else {
                toastr.error("Failed!");
            }
        });
    };

    $scope.Reset = function () {
        //alert($scope.EndDate);

        $scope.uiID = "";
        $scope.ProjectNo = "";
        $scope.GenericStrength = "";
        $scope.DosageName = "";
        $scope.Remarks = "";
        $scope.PreparedDate = "";
        $scope.PreparedBy = "";
        $scope.ApprovalStatus = "";
        $scope.Comments = "";
        //$scope.gridActivityWiseTaskOptions.data = [];
        //$scope.gridDocOptions.data = [];

        //$scope.GanttChartApprovalDate = $.datepicker.formatDate('dd-mm-yy', new Date());
        $scope.ApprovalDate = $.datepicker.formatDate('dd/mm/yy', new Date());
        //$scope.isDisable = false;
        $scope.btnSaveValue = "Save";
    };
});