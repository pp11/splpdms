app.controller("GanttChartInitiateCtrl", function ($scope, $http, $filter, $timeout) {
    //$scope.EventPerm(65);216
    $timeout(function () {
        $scope.EventPerm($scope.frmGanttChartInitiate.Department == "PMD" ? 65 : $scope.frmGanttChartInitiate.Department == "IMD" ? 216 : 0);
    }, 10);

    $scope.isDisable = false;
    $scope.btnSaveValue = "Save";

    //$scope.isDisabled = false;

    $scope.GanttChartDate = $.datepicker.formatDate('dd/mm/yy', new Date());
    $scope.TentativeLaunchingDate = $.datepicker.formatDate('dd/mm/yy', new Date());
    var index = null;

    //*********Activity task******

    //*******Project List Detail************

    $scope.GetProjectList = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "GanttChartInitiate/GetProjectList",
            params: { department: $scope.frmGanttChartInitiate.Department }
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

    $scope.GetGanttChartList = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "GanttChartInitiate/GetGanttChartList",
            params: { department: $scope.frmGanttChartInitiate.Department }
        }).then(function (response) {
            if (response.data.length > 0) {
                $('#GanttChartModal').modal('show');
                $scope.gridGanttChartOptions.data = response.data;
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

        { name: 'GanttChartMstID', displayName: "GanttChartMstID", visible: false },
        { name: 'ProjectNo', displayName: "Project No", width: "120" },

        { name: 'GenericStrength', displayName: "Generic & Strength", width: "450" },
        { name: 'DosageName', displayName: "Dosage Form", width: "300" },

        { name: 'NarcoticStatus', displayName: "NarcoticStatus", visible: false },
        // { name: 'NarcoticStatus', displayName: "NarcoticStatus", visible: false },
        { name: 'RmProcurement', displayName: "RmProcurement", cellFilter: "FullDateTime", visible: false },
        { name: 'Specification', displayName: "Specification", cellFilter: "FullDateTime", visible: false },
        { name: 'TentativeLaunchingDate', displayName: "TentativeLaunchingDate", cellFilter: "FullDateTime", visible: false },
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
        $scope.DosageName = row.entity.DosageName;;
        $scope.PreparedBy = row.entity.PreparedBy;
        $scope.PreparedDate = $filter('FullDateTime')(row.entity.ProposalDate);

        $('#AllProposalModal').modal('hide');
    }

    //***********GanttChart grid*********************
    var columnGanttChartList = [

        { name: 'GanttChartMstID', displayName: "GanttChartMstID", visible: false },
        { name: 'ProjectNo', displayName: "Project No", width: "100" },

        { name: 'GenericStrength', displayName: "Generic & Strength", width: "300" },
        { name: 'DosageName', displayName: "Dosage Form", width: "250" },

        { name: 'NarcoticStatus', displayName: "NarcoticStatus", visible: false },
        //{ name: 'NarcoticStatus', displayName: "NarcoticStatus", visible: false },
        { name: 'RmProcurement', displayName: "RmProcurement", cellFilter: "FullDateTime", visible: false },
        { name: 'Specification', displayName: "Specification", cellFilter: "FullDateTime", visible: false },
        { name: 'TentativeLaunchingDate', displayName: "TentativeLaunchingDate", cellFilter: "FullDateTime", visible: false },
        { name: 'Remarks', displayName: "Remarks", visible: false },
        { name: 'PreparedBy', displayName: "PreparedByComments", visible: false },
        { name: 'ProposalDate', displayName: "Remarks", visible: false },
        { name: 'ApprovalStatus', displayName: "Approval Status", width: "200" }
        //{ name: 'ApprovalDate', displayName: "Approval Date", cellFilter: "FullDateTime", width: "100" }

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
        $scope.Reset();
        $scope.ProjectNo = row.entity.ProjectNo;
        $scope.GenericStrength = row.entity.GenericStrength;
        $scope.DosageName = row.entity.DosageName;

        $scope.uiID = row.entity.GanttChartMstID;
        $scope.NarcoticStatus = row.entity.NarcoticStatus;
        $scope.FacilityRequirement = row.entity.FacilityRequirement;
        $scope.RmProcurement = row.entity.RmProcurement;
        $scope.Specification = row.entity.Specification;
        $scope.TentativeLaunchingDate = row.entity.TentativeLaunchingDate;
        $scope.Remarks = row.entity.Remarks;

        //$scope.uiCode = row.entity.MfrNo;
        //$scope.btnSaveValue = "Update";
        ;
        $scope.PreparedBy = row.entity.PreparedBy;
        $scope.PreparedDate = $filter('FullDateTime')(row.entity.ProposalDate);
        if (row.entity.ApprovalStatus === ""
            || row.entity.ApprovalStatus === undefined
            || row.entity.ApprovalStatus === null
            || row.entity.ApprovalStatus === "NotApproved"
            || row.entity.ApprovalStatus === "OnHold") {
            $scope.isDisable = false;
            $scope.btnSaveValue = "Update";
        } else {
            $scope.isDisable = true;
            $scope.btnSaveValue = "Save";
        }

        $('#GanttChartModal').modal('hide');
    }

    //******** Save Data***********************

    $scope.SaveData = function () {
        //alert($scope.EndDate);
        //var trackNo = '';
        //if ($scope.uiID == undefined) {
        //    trackNo = $scope.DocTrackNo;
        //} else {
        //    trackNo = $scope.uiID;
        //}
        $scope.GanttChartDB = {};
        $scope.GanttChartDB.GanttChartMstID = $scope.uiID;
        $scope.GanttChartDB.Department = $scope.frmGanttChartInitiate.Department;
        $scope.GanttChartDB.ProjectNo = $scope.ProjectNo;
        $scope.GanttChartDB.NarcoticStatus = $scope.NarcoticStatus;
        $scope.GanttChartDB.FacilityRequirement = $scope.FacilityRequirement;
        $scope.GanttChartDB.RmProcurement = $scope.RmProcurement;
        $scope.GanttChartDB.Specification = $scope.Specification;
        $scope.GanttChartDB.TentativeLaunchingDate = $scope.TentativeLaunchingDate;
        $scope.GanttChartDB.Remarks = $scope.Remarks;
        // var activityWiseTaskData = $scope.gridActivityWiseTaskOptions.data;
        //var gridDocOptions = $scope.gridDocOptions.data;

        $http({
            method: "post",
            url: MyApp.rootPath + "GanttChartInitiate/InsertOrUpdateGanttChartMST",
            datatype: "json",
            //data: { proposalMst: $scope.SaveDb, proposalMarketBdDtl: existingProductData, proposalReferenceDtl: referenceProductData }
            data: { ganttChartMStDb: $scope.GanttChartDB, formName: $scope.FormTitle, deptName: $scope.MenuName }
        }).then(function (response) {
            if (response.data.Status == "Yes") {
                OperationMsg(response.data.Mode);
                //$scope.uiCode = response.data.Code;
                $scope.uiID = response.data.ID;
                //$scope.uiCode = response.data.Code;
                $scope.btnSaveValue = "Update";
                // $scope.isDisabled = true;
            } else {
                toastr.error("Failed!");
            }
        });
    };

    $scope.Reset = function () {
        //alert($scope.EndDate);

        // $scope.DocTrackNo = "";
        $scope.uiID = "";
        $scope.ProjectNo = "";
        $scope.NarcoticStatus = "Yes";
        $scope.FacilityRequirement = "";
        $scope.RmProcurement = "";
        $scope.Specification = "";
        $scope.GenericStrength = "";
        $scope.DosageName = "";
        $scope.Remarks = "";
        $scope.PreparedDate = "";
        $scope.PreparedBy = "";
        $scope.TentativeLaunchingDate = $.datepicker.formatDate('dd/mm/yy', new Date());
        // $scope.gridActivityWiseTaskOptions.data = [];
        //$scope.gridDocOptions.data = [];

        $scope.GanttChartDate = $.datepicker.formatDate('dd/mm/yy', new Date());

        $scope.isDisable = false;
        $scope.btnSaveValue = "Save";
    };
});