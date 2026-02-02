app.controller("MFRApprovalCtrl", function ($scope, $http, $filter, $timeout) {
    //$scope.EventPerm(160);
    $timeout(function () {
        $scope.EventPerm($scope.frmMFRApproval.Department == "PMD" ? 160 : $scope.frmMFRApproval.Department == "IMD" ? 218 : 0);
    }, 10);
    $scope.btnSaveValue = "Save";
    $scope.isDisabled = false;
    $scope.MFRDate = $.datepicker.formatDate('dd/mm/yy', new Date());
    $scope.MFRApprovalDate = $.datepicker.formatDate('dd/mm/yy', new Date());
    var index = null;

    $scope.GetProposalList = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "MFRSBHApproval/GetProposalListForMFR",
            params: { department: $scope.frmMFRApproval.Department }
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
    };

    $scope.GetMFRApprovalList = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "MFRSBHApproval/GetMFRApprovalList",
            params: { department: $scope.frmMFRApproval.Department }
        }).then(function (response) {
            if (response.data.length > 0) {
                $('#AllApprovalModal').modal('show');
                $scope.gridAllApprovalOptions.data = response.data;
            } else {
                toastr.warning("No Data Found!");
            }
        },
            function () {
                toastr.warning("Error Occurred");
            });
    };

    //***** avalable Dosage****************

    //*****************Get Proposal Info ************

    $scope.GetProposalInfo = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "MFRSBHApproval/GetAllProposalFromMFR"
        }).then(function (response) {
            if (response.data.length > 0) {
                $('#AllProposalModal').modal('show');
                $scope.gridAllProposalOptions.data = response.data;
            } else {
                toastr.warning("No Data Found!");
            }
        }, function () {
            toastr.warning("Error Occurred");
        });
    };

    //***********all proposal grid*********************
    var columnAllProposalList = [

        { name: 'MfrID', displayName: "MfrID", visible: false },
        { name: 'MfrNo', displayName: "MfrNo", visible: false },
        { name: 'ProposalNo', displayName: "Proposal No", width: "100" },
        { name: 'MfrStatus', displayName: "Status", visible: false },
        { name: 'GenericStrength', displayName: "Generic & Strength", width: "450" },
        { name: 'DosageName', displayName: "Dosage Form", width: "420" },
        { name: 'SplAvailableDosage', displayName: "Spl Available Dosage", visible: false },
        { name: 'RecommandedDosage', displayName: " Recommanded Dosage", visible: false },
        { name: 'ImpactOnExistingProduct', displayName: "Impact On ExistingProduct", visible: false },
        { name: 'ClinicalAdvantage', displayName: "ClinicalAdvantage", visible: false },
        { name: 'PreparedByComments', displayName: "PreparedByComments", visible: false },
        { name: 'Remarks', displayName: "Remarks", visible: false },
        { name: 'PreparedBy', displayName: "PreparedByComments", visible: false },
        { name: 'PreparedDate', displayName: "Remarks", cellFilter: "FullDateTime", visible: false }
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
        $scope.ProposalNo = row.entity.ProposalNo;
        $scope.GenericStrength = row.entity.GenericStrength;
        $scope.DosageName = row.entity.DosageName;
        $scope.uiID = row.entity.MfrID;
        $scope.uiCode = row.entity.MfrNo;
        $scope.Status = row.entity.MfrStatus;
        $scope.SplAvailableDosage = row.entity.SplAvailableDosage;
        $scope.RecommandedDosage = row.entity.RecommandedDosage;

        $scope.ImpactOnExistingProduct = row.entity.ImpactOnExistingProduct;
        $scope.ClinicalAdvantage = row.entity.ClinicalAdvantage;
        $scope.PreparedByComments = row.entity.PreparedByComments;
        $scope.Remarks = row.entity.Remarks;
        $scope.PreparedBy = row.entity.PreparedBy;
        $scope.PreparedDate = $filter('FullDateTime')(row.entity.PreparedDate);
        if (row.entity.SBHApprovedBy !== undefined) {
            $scope.ApprovalStatus = "";
            $scope.MFRApprovalDate = $.datepicker.formatDate('dd/mm/yy', new Date());
            $scope.Comments = "";
        }

        $('#AllProposalModal').modal('hide');
    };

    //***********all Approval grid*********************
    var columnAllApprovallList = [

        { name: 'MfrID', displayName: "MfrID", visible: false },
        { name: 'MfrNo', displayName: "MfrNo", visible: false },
        { name: 'ProposalNo', displayName: "Proposal No", width: "100" },
        { name: 'MfrStatus', displayName: "Status", visible: false },
        { name: 'GenericStrength', displayName: "Generic & Strength", width: "400" },
        { name: 'DosageName', displayName: "Dosage Form", width: "300" },
        { name: 'SplAvailableDosage', displayName: "Spl Available Dosage", visible: false },
        { name: 'RecommandedDosage', displayName: " Recommanded Dosage", visible: false },
        { name: 'ImpactOnExistingProduct', displayName: "Impact On ExistingProduct", visible: false },
        { name: 'ClinicalAdvantage', displayName: "ClinicalAdvantage", visible: false },
        { name: 'PreparedByComments', displayName: "PreparedByComments", visible: false },
        { name: 'Remarks', displayName: "Remarks", visible: false },
        { name: 'PreparedBy', displayName: "PreparedByComments", visible: false },
        { name: 'PreparedDate', displayName: "Remarks", cellFilter: "FullDateTime", visible: false },

        { name: 'SBHApprovalStatus', displayName: "Approval Status", width: "180" },
        { name: 'SBHComments', displayName: "PreparedByComments", visible: false },
        { name: 'SBHApprovedBy', displayName: "SBHApprovedBy", visible: false },
        { name: 'SBHApprovedDate', displayName: "SBHApprovedDate", cellFilter: "FullDateTime", visible: false }
    ];

    $scope.gridAllApprovalOptions = {
        enableFiltering: true,
        enableSorting: true,
        enableColumnResizing: true,
        paginationPageSizes: [8, 16, 24],
        paginationPageSize: 8,
        columnDefs: columnAllApprovallList,
        rowTemplate: rowApprovalTemplate()
    };

    function rowApprovalTemplate() {
        return '<div  ng-dblclick="grid.appScope.rowApprovalDblClickComp(row)" >' +
            '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    }
    $scope.rowApprovalDblClickComp = function (row) {
        $scope.ProposalNo = row.entity.ProposalNo;
        $scope.GenericStrength = row.entity.GenericStrength;
        $scope.DosageName = row.entity.DosageName;
        $scope.uiID = row.entity.MfrID;
        $scope.uiCode = row.entity.MfrNo;
        $scope.Status = row.entity.MfrStatus;
        $scope.SplAvailableDosage = row.entity.SplAvailableDosage;
        $scope.RecommandedDosage = row.entity.RecommandedDosage;

        $scope.ImpactOnExistingProduct = row.entity.ImpactOnExistingProduct;
        $scope.ClinicalAdvantage = row.entity.ClinicalAdvantage;
        $scope.PreparedByComments = row.entity.PreparedByComments;
        $scope.Remarks = row.entity.Remarks;
        $scope.PreparedBy = row.entity.PreparedBy;
        $scope.PreparedDate = $filter('FullDateTime')(row.entity.PreparedDate);
        if (row.entity.SBHApprovedBy !== undefined) {
            $scope.ApprovalStatus = "";
            $scope.MFRApprovalDate = $filter('FullDateTime')(row.entity.SBHApprovedDate);
            $scope.Comments = row.entity.SBHComments;
        }
        //else if (row.entity.MarketingApprovedBy != undefined) {
        //    $scope.ApprovalStatus = row.entity.MartketingApprovalStatus;
        //    $scope.MFRApprovalDate = $filter('FullDateTime')(row.entity.MarketingApprovedDate);
        //    $scope.Comments = row.entity.MarketingComments;
        //}
        $('#AllApprovalModal').modal('hide');
    };

    //******** Save Data***********************

    $scope.SaveData = function () {
        //alert($scope.EndDate);

        $scope.MfrMstDb = {};
        $scope.MfrMstDb.MfrID = $scope.uiID;
        $scope.MfrMstDb.Department = $scope.frmMFRApproval.Department;
        if ($scope.ApprovalStatus == '') {
            toastr.error("Provide Approval Status!")
            return
        }
        $scope.MfrMstDb.SBHApprovalStatus = $scope.ApprovalStatus;
        $scope.MfrMstDb.SBHComments = $scope.Comments;
        $scope.MfrMstDb.MfrNo = $scope.uiCode;
        $scope.MfrMstDb.ProposalNo = $scope.ProposalNo;

        $http({
            method: "post",
            url: MyApp.rootPath + "MFRSBHApproval/InsertOrUpdateMFRMST",
            datatype: "json",
            data: { MfrMstDb: $scope.MfrMstDb, formName: $scope.FormTitle, deptName: $scope.MenuName }
        }).then(function (response) {
            if (response.data.Status === "Yes") {
                OperationMsg(response.data.Mode);
                $scope.isDisabled = true;
            } else {
                toastr.error("Failed!");
            }
        });
    };

    $scope.Reset = function () {
        $scope.uiID = "";
        $scope.uiCode = "";
        $scope.ProposalNo = "";
        $scope.SplAvailableDosage = "";
        $scope.RecommandedDosage = "";
        $scope.Status = "";

        //$scope.MfrMstDb.Status = $scope.Status;
        $scope.ImpactOnExistingProduct = "";
        $scope.ClinicalAdvantage = "";
        $scope.PreparedByComments = "";
        $scope.Remarks = "";
        //$scope.gridAvailableDosageOptions.data = "";
        //$scope.gridDosageStrategyOptions.data = "";
        // $scope.gridDocOptions.data = "";
        $scope.GenericStrength = "";
        $scope.DosageName = "";
        $scope.MFRApprovalDate = $.datepicker.formatDate('dd/mm/yy', new Date());

        $scope.btnSaveValue = "Save";

        $scope.ApprovalStatus = "";
        $scope.Comments = "";
        $scope.PreparedBy = "";
        $scope.PreparedDate = "";
    };
});