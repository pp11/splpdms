app.controller("myCtrl", function ($scope, $http, $filter, $window) {
    $scope.EventPerm(45);
    $scope.btnSaveValue = "Save";

    $scope.GetProposalList = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "ManufacturingFeasibility/GetProposalListForReport",
        }).then(function (response) {
            if (response.data !== "" && response.data.length > 0) {
                $('#ProposalInfoModal').modal('show');
                $scope.gridProposalInfoOptions.data = response.data;
            } else {
                toastr.warning("No Data Found!");
            }
        }, function () {
            toastr.warning("Error Occurred");
        });
    };

    var proposalColumnList = [
        { name: 'Department', displayName: "Department", width: "80" },
        { name: 'ProposalNo', displayName: "Proposal No", width: "100" },
        { name: 'ProposalID', displayName: "ProposalID", visible: false },
        { name: 'ProposalDate', displayName: "Proposal Date", cellFilter: "FullDateTime", width: "100" },
        { name: 'ProductNatureName', displayName: "Product Nature Name", visible: false },
        { name: 'TherapeuticClass', displayName: "TherapeuticClass", visible: false },
        { name: 'GenericStrength', displayName: "Generic & Strength", width: "200" },
        { name: 'TherapeuticName', displayName: "Therapeutic Class", width: "180" },

        { name: 'Indication', displayName: "Indication", width: "200" },
        { name: 'DosageForm', displayName: "DosageForm", visible: false },
        { name: 'PackSizeName', displayName: "PackSizeName", visible: false },
        { name: 'PackagingName', displayName: "PackagingName", visible: false },
        { name: 'DosageName', displayName: "Dosage Form", width: "100" }
    ];

    $scope.gridProposalInfoOptions = {
        enableFiltering: true,
        enableSorting: true,
        //enableHorizontalScrollbar: true,
        //enableVerticalScrollbar: true,
        enableColumnResizing: true,
        paginationPageSizes: [8, 16, 24],
        paginationPageSize: 8,
        columnDefs: proposalColumnList,
        rowTemplate: rowTemplate()
    };

    function rowTemplate() {
        return '<div ng-class="{ \'grey\':row.entity.ApprovedStatus!=undefiened }" ng-dblclick="grid.appScope.rowDblClickCompSearch(row)" >' +
            '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    }

    $scope.rowDblClickCompSearch = function (row) {
        $scope.Reset();
        $scope.ProposalNo = row.entity.ProposalNo;
        $scope.ProposalDate = $filter('FullDateTime')(row.entity.ProposalDate);
        $scope.TherapeuticClass = row.entity.TherapeuticName;

        $scope.GenericStrength = row.entity.GenericStrength;
        $scope.Indication = row.entity.Indication;
        $scope.DosageForm = row.entity.DosageName;

        $scope.PackSize = row.entity.PackSizeName;
        $scope.Packaging = row.entity.PackagingName;

        $('#ProposalInfoModal').modal('hide');
    };

    $scope.SaveData = function () {
        $scope.SaveDb = {};

        $scope.SaveDb.ManufacturingFeasibilityRepID = $scope.uiID;
        $scope.SaveDb.ProposalNo = $scope.ProposalNo;
        $scope.SaveDb.Comments = $scope.Comments;
        $scope.SaveDb.SpecialPrecautions = $scope.SpecialPrecautions;

        $http({
            method: "post",
            url: MyApp.rootPath + "ManufacturingFeasibility/InsertOrUpdateMFReports",
            datatype: "json",
            data: { mfr: $scope.SaveDb, formName: $scope.FormTitle, deptName: $scope.MenuName }
        }).then(function (response) {
            if (response.data.Status === "Yes") {
                OperationMsg(response.data.Mode);
                $scope.uiID = response.data.ID;
                $scope.btnSaveValue = "Update";
            } else {
                toastr.error("Failed!");
            }
        });
    }

    $scope.Reset = function () {
        $scope.uiID = "";
        $scope.ProposalNo = "";
        $scope.Comments = "";
        $scope.GenericStrength = "";
        $scope.DosageForm = "";
        $scope.TherapeuticClass = "";
        $scope.StrengthCode = "";
        $scope.PackSize = "";
        $scope.Packaging = "";
        $scope.SpecialPrecautions = "";
        $scope.btnSaveValue = "Save";
    }

    $scope.GetFeasibilityReportList = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "ManufacturingFeasibility/GetFeasibilityReportList"
        }).then(function (response) {
            //if (response.data !== "") {
            if (response.data.length > 0) {
                $('#MFReportModal').modal('show');
                $scope.gridMFReportOptions.data = response.data;
            } else {
                toastr.warning("No Data Found!");
            }
        }, function () {
            toastr.warning("Error Occurred");
        });
    };

    var mfColumnList = [
        { name: 'ManufacturingFeasibilityRepID', displayName: "ManufacturingFeasibilityRepID", visible: false },
        { name: 'Department', displayName: "Department", width: "80" },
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
        { name: 'SpecialPrecautions', displayName: "SpecialPrecautions", width: "100" },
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
        $scope.Reset();
        $scope.uiID = row.entity.ManufacturingFeasibilityRepID;
        $scope.ProposalNo = row.entity.ProposalNo;
        //$scope.ProposalDate = $filter('FullDateTime')(row.entity.ProposalDate);
        $scope.TherapeuticClass = row.entity.TherapeuticName;

        $scope.GenericStrength = row.entity.GenericStrength;
        $scope.Indication = row.entity.Indication;
        $scope.DosageForm = row.entity.DosageName;

        $scope.PackSize = row.entity.PackSizeName;
        $scope.Packaging = row.entity.PackagingName;
        $scope.Comments = row.entity.Comments;
        $scope.PackSizeName = row.entity.PackSize;
        $scope.PackagingName = row.entity.Packaging;
        $scope.SpecialPrecautions = row.entity.SpecialPrecautions;
        $scope.btnSaveValue = "Update";
        $('#MFReportModal').modal('hide');
    };
    $scope.GetMFStudyRPT = function () {
        $window.open("GetAllFeasibilityReport?ProposalNo="+ $scope.ProposalNo + "","_blank");
    };
});