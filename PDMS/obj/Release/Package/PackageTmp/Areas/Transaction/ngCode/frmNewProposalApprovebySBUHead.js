app.controller("newProposalApprovbySBUHeadCtrl", function ($scope, $http, $filter, $timeout) {
   // $scope.EventPerm(159);
    $timeout(function () {
        $scope.EventPerm($scope.frmNewProposalApprovbySBUHead.Department == "PMD" ? 159 : $scope.frmNewProposalApprovbySBUHead.Department == "IMD" ? 217 : 0);
    }, 10);
    $scope.btnSaveValue = "Save";
    $scope.NewProposalDateApprovbySBUHead = $.datepicker.formatDate('dd/mm/yy', new Date());
    $scope.ApprovalDatebySBUHead = $.datepicker.formatDate('dd/mm/yy', new Date());

    //**********************Get  Proposal Approv by SBUHead List***************************

    $scope.GetProposalApprovbySBUHeadList = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "NewproposalApprovbySBUHead/GetProposalApprovbySBUHeadList",
            params: { department: $scope.frmNewProposalApprovbySBUHead.Department }
        }).then(function (response) {
            if (response.data != "") {
                $('#NewProposalApprovbySBUHeadModal').modal('show');
                $scope.gridNewProposalApprovbySBUHeadOptions.data = response.data;
            } else {
                toastr.warning("No Data Found!");
            }
        }, function () {
            toastr.warning("Error Occurred");
        });
    };

    //**********************Get new Proposal Approv by SBUHead List***************************
    $scope.GetProposalInfo = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "NewproposalApprovbySBUHead/GetProposalInfo",
            params: { department: $scope.frmNewProposalApprovbySBUHead.Department }
        }).then(function (response) {
            if (response.data != "") {
                $('#NewProposalApprovbySBUHeadModal').modal('show');
                $scope.gridNewProposalApprovbySBUHeadOptions.data = response.data;
            } else {
                toastr.warning("No Data Found!");
            }
        }, function () {
            toastr.warning("Error Occurred");
        });
    };

    //**********************grid New Proposal Approv by SBUHead Options***************************

    var columnNewProposalApprovbySBUHeadList = [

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
        { name: 'SBUApprvStatus', displayName: "SBU Head Status", width: "120" },
        { name: 'ApprovedStatus', displayName: "Approved Status", width: "120" },
        { name: 'SBUApprvDate', displayName: "SBUApprvDate", cellFilter: "FullDateTime", visible: false },
        { name: 'SBUApprvComments', displayName: "SBUApprvComments", visible: false }

        
    ];

    $scope.gridNewProposalApprovbySBUHeadOptions = {
        enableFiltering: true,
        enableSorting: true,
        enableColumnResizing: true,
        paginationPageSizes: [8, 16, 24],
        paginationPageSize: 8,
        columnDefs: columnNewProposalApprovbySBUHeadList,
        rowTemplate: gridNewProposalApprovbySBUHeadOptionsRowTemplate()
    };

    function gridNewProposalApprovbySBUHeadOptionsRowTemplate() {
        return '<div ng-class="{ \'grey\':row.entity.ApprovedStatus===\'OnHold\' }" ng-dblclick="grid.appScope.gridNewProposalApprovbySBUHeadOptionsRowDblClickComp(row)" >' +
            '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    }
    $scope.gridNewProposalApprovbySBUHeadOptionsRowDblClickComp = function (row) {
        $scope.Reset();
        $scope.uiID = row.entity.ProposalID;
        $scope.uiCode = row.entity.ProposalNo;
        $scope.NewProposalDateApprovbySBUHead = $filter('FullDateTime')(row.entity.ProposalDate);
        $scope.NatureOfProduct = row.entity.ProductNatureName;
        $scope.NatureOfProductCode = row.entity.NatureOfProduct;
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
        if (row.entity.SBUApprvStatus != undefined) {
            $scope.ApprovalStatusbySBUHead = row.entity.SBUApprvStatus;
            $scope.ApprovalDatebySBUHead = $filter('FullDateTime')(row.entity.SBUApprvDate);
            $scope.Comments = row.entity.SBUApprvComments;
        } else {
            $scope.ApprovalStatusbySBUHead = "";
            $scope.ApprovalDatebySBUHead = $.datepicker.formatDate('dd/mm/yy', new Date());
            $scope.Comments = "";
        }
        $('#NewProposalApprovbySBUHeadModal').modal('hide');
    };

    //**********************SaveData***************************

    $scope.SaveData = function () {
        $scope.SaveDb = {};
        $scope.SaveDb.ProposalID = $scope.uiID;
        $scope.SaveDb.ProposalNo = $scope.uiCode;
        $scope.SaveDb.Department = $scope.frmNewProposalApprovbySBUHead.Department;
        $scope.SaveDb.SBUApprvComments = $scope.Comments;
        $scope.SaveDb.SBUApprvStatus = $scope.ApprovalStatusbySBUHead;
        $scope.SaveDb.NatureOfProduct = $scope.NatureOfProductCode;

        $http({
            method: "post",
            url: MyApp.rootPath + "NewProposalApprovbySBUHead/CheckNewProductProposal",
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
        $scope.NewproposalApprovbySBUHead = $.datepicker.formatDate('dd/mm/yy', new Date());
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
        $scope.ApprovalStatusbySBUHead = "";
        //$scope.gridReferenceProductOptions.data = [];
        //$scope.gridExistingProductOptions.data = [];
    };
});