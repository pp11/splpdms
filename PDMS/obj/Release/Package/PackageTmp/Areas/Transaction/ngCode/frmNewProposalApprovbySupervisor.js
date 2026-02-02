app.controller("newProposalApprovbySupervisorCtrl", function ($scope, $http, $filter, $timeout) {
    //$scope.EventPerm(5);
    $timeout(function () {
        $scope.EventPerm($scope.frmNewProposalApprovbySupervisor.Department == "PMD" ? 5 : $scope.frmNewProposalApprovbySupervisor.Department == "IMD" ? 202 : 0);
    }, 10);

    $scope.btnSaveValue = "Save";
    $scope.NewProposalDateApprovbySupervisor = $.datepicker.formatDate('dd/mm/yy', new Date());
    $scope.ApprovalDatebySupervisor = $.datepicker.formatDate('dd/mm/yy', new Date());

    //**********************Get  Proposal Approv by Supervisor List***************************

    $scope.GetProposalApprovbySupervisorList = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "NewproposalApprovbySupervisor/GetProposalApprovbySupervisorList",
            params: { department: $scope.frmNewProposalApprovbySupervisor.Department }
        }).then(function (response) {
            if (response.data != "") {
                $('#NewProposalApprovbySupervisorModal').modal('show');
                $scope.gridNewProposalApprovbySupervisorOptions.data = response.data;
            } else {
                toastr.warning("No Data Found!");
            }
        }, function () {
            toastr.warning("Error Occurred");
        });
    };

    //**********************Get new Proposal Approv by Supervisor List***************************
    $scope.GetProposalInfo = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "NewproposalApprovbySupervisor/GetProposalInfo",
            params: { department: $scope.frmNewProposalApprovbySupervisor.Department }
        }).then(function (response) {
            if (response.data != "") {
                $('#NewProposalApprovbySupervisorModal').modal('show');
                $scope.gridNewProposalApprovbySupervisorOptions.data = response.data;
            } else {
                toastr.warning("No Data Found!");
            }
        }, function () {
            toastr.warning("Error Occurred");
        });
    };

    //**********************grid New Proposal Approv by Supervisor Options***************************

    var columnNewProposalApprovbySupervisorList = [

        { name: 'ProposalNo', displayName: "Proposal No", width: "100" },
        { name: 'ProposalID', displayName: "ProposalID", visible: false },
        { name: 'ProposalDate', displayName: "Proposal Date", cellFilter: "FullDateTime", width: "100" },
        { name: 'NatureOfProduct', displayName: "NatureOfProduct", visible: false },
        { name: 'ProductNatureName', displayName: "Product Nature Name", visible: false },
        { name: 'TherapeuticClass', displayName: "TherapeuticClass", visible: false },
        { name: 'GenericStrength', displayName: "Generic & Strength", width: "200" },
        { name: 'TherapeuticName', displayName: "Therapeutic Class", width: "180" },

        { name: 'DosageForm', displayName: "DosageForm", visible: false },
        { name: 'DosageName', displayName: "Dosage Form", width: "100" },
        { name: 'Indication', displayName: "Indication", width: "200" },
        { name: 'PackSize', displayName: "PackSize", visible: false },
        { name: 'PackSizeName', displayName: "Pack Size", width: "100" },

        { name: 'RouteOfAdministration', displayName: "RouteOfAdministration", visible: false },
        { name: 'RouteOfAdminName', displayName: "Route Of Admin Name", visible: false },
        { name: 'ModeOfPackaging', displayName: "ModeOfPackaging", visible: false },
        { name: 'PackagingName', displayName: "Packaging Name", visible: false },
        { name: 'TentativePriceRange', displayName: "TentativePriceRange", visible: false },
        { name: 'Reference', displayName: "Reference", visible: false },
        { name: 'UnitSalesMonth', displayName: "UnitSalesMonth", visible: false },
        { name: 'UnitSalesYear', displayName: "UnitSalesYear", visible: false },

        { name: 'ValueSalesYear', displayName: "ValueSalesYear", visible: false },
        { name: 'Remarks', displayName: "Remarks", visible: false },
        { name: 'CheckedStatus', displayName: "Checked Status", width: "120" },
        { name: 'ApprovedStatus', displayName: "Approved Status", width: "120" },
        { name: 'CheckedDate', displayName: "CheckedDate", cellFilter: "FullDateTime", visible: false },
        { name: 'CheckedByComments', displayName: "CheckedByComments", visible: false }

    ];

    $scope.gridNewProposalApprovbySupervisorOptions = {
        enableFiltering: true,
        enableSorting: true,
        enableColumnResizing: true,
        paginationPageSizes: [8, 16, 24],
        paginationPageSize: 8,
        columnDefs: columnNewProposalApprovbySupervisorList,
        rowTemplate: gridNewProposalApprovbySupervisorOptionsRowTemplate()
    };

    function gridNewProposalApprovbySupervisorOptionsRowTemplate() {
        return '<div ng-class="{ \'grey\':row.entity.ApprovedStatus===\'OnHold\' }" ng-dblclick="grid.appScope.gridNewProposalApprovbySupervisorOptionsRowDblClickComp(row)" >' +
            '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    }
    $scope.gridNewProposalApprovbySupervisorOptionsRowDblClickComp = function (row) {
        $scope.Reset();
        $scope.uiID = row.entity.ProposalID;
        $scope.uiCode = row.entity.ProposalNo;
        $scope.NewProposalDateApprovbySupervisor = $filter('FullDateTime')(row.entity.ProposalDate);
        $scope.NatureOfProduct = row.entity.ProductNatureName;
        $scope.TherapeuticClass = row.entity.TherapeuticName;

        $scope.GenericStrength = row.entity.GenericStrength;
        $scope.Indication = row.entity.Indication;
        $scope.DosageForm = row.entity.DosageName;

        $scope.PackSize = row.entity.PackSizeName;
        $scope.RouteOfAdministration = row.entity.RouteOfAdministration;
        $scope.Packaging = row.entity.PackagingName;

        $scope.TentativePriceRange = row.entity.TentativePriceRange;
        $scope.Reference = row.entity.Reference;
        $scope.UnitSalesMonth = row.entity.UnitSalesMonth;

        $scope.UnitSalesYear = row.entity.UnitSalesYear;
        $scope.ValueSalesYear = row.entity.ValueSalesYear;
        $scope.Remarks = row.entity.Remarks;
        if (row.entity.CheckedStatus != undefined) {
            $scope.ApprovalStatusbySupervisor = row.entity.CheckedStatus;
            $scope.ApprovalDatebySupervisor = $filter('FullDateTime')(row.entity.CheckedDate);
            $scope.Comments = row.entity.CheckedByComments;
        } else {
            $scope.ApprovalStatusbySupervisor = "";
            $scope.ApprovalDatebySupervisor = $.datepicker.formatDate('dd/mm/yy', new Date());
            $scope.Comments = "";
        }

        //$http({
        //    method: "GET",
        //    url: MyApp.rootPath + "NewProductProposal/GetExistingProductList",
        //    params: { proposalNo: row.entity.ProposalNo }
        //}).then(function (response) {
        //    if (response.data != "") {
        //        $scope.gridExistingProductOptions.data = response.data;
        //    } else {
        //    }
        //}, function () {
        //    toastr.warning("Error Occurred");
        //});

        //$http({
        //    method: "GET",
        //    url: MyApp.rootPath + "NewProductProposal/GetReferenceProductList",
        //    params: { proposalNo: row.entity.ProposalNo }
        //}).then(function (response) {
        //    if (response.data != "") {
        //        $scope.gridReferenceProductOptions.data = response.data;

        //    } else {
        //    }
        //}, function () {
        //    toastr.warning("Error Occurred");
        //});
        //$scope.btnSaveValue = "Update";
        $('#NewProposalApprovbySupervisorModal').modal('hide');
    };

    //**********************SaveData***************************

    $scope.SaveData = function () {
        $scope.SaveDb = {};
        $scope.SaveDb.ProposalID = $scope.uiID;
        $scope.SaveDb.Department = $scope.frmNewProposalApprovbySupervisor.Department;
        $scope.SaveDb.ProposalNo = $scope.uiCode;
        $scope.SaveDb.CheckedByComments = $scope.Comments;
        $scope.SaveDb.CheckedStatus = $scope.ApprovalStatusbySupervisor;
        $http({
            method: "post",
            url: MyApp.rootPath + "NewProposalApprovbySupervisor/CheckNewProductProposal",
            datatype: "json",
            data: { proposalMst: $scope.SaveDb, formName: $scope.FormTitle, deptName: $scope.MenuName }
        }).then(function (response) {
            if (response.data.Status == "Yes") {
                OperationMsg(response.data.Mode);
                //$scope.uiCode = response.data.Code;
                //$scope.uiID = response.data.ID;
            } else {
                toastr.error("Failed!");
            }
        });
    };
    //**********************Reset***************************
    $scope.Reset = function () {
        $scope.uiID = "";
        $scope.uiCode = "";
        $scope.NewproposalApprovbySupervisor = $.datepicker.formatDate('dd/mm/yy', new Date());
        $scope.NatureOfProduct = undefined;
        $scope.TherapeuticClass = undefined;

        $scope.GenericStrength = "";
        $scope.Indication = "";
        $scope.DosageForm = undefined;

        $scope.PackSize = undefined;
        $scope.RouteOfAdministration = undefined;
        $scope.Packaging = undefined;

        $scope.TentativePriceRange = "";
        $scope.Reference = "";
        $scope.UnitSalesMonth = "";

        $scope.UnitSalesYear = "";
        $scope.ValueSalesYear = "";
        $scope.Remarks = "";
        $scope.Comments = "";
        $scope.ApprovalStatusbySupervisor = "";
        //$scope.gridReferenceProductOptions.data = [];
        //$scope.gridExistingProductOptions.data = [];
    };
});