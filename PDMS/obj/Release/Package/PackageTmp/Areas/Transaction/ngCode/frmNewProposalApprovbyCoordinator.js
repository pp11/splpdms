app.controller("newProposalApprovbyCoordinatorCtrl", function ($scope, $http, $filter, $timeout) {
    //$scope.EventPerm(2);
    $timeout(function () {
        $scope.EventPerm($scope.frmNewProposalApprovbyCoordinator.Department == "PMD" ? 2 : $scope.frmNewProposalApprovbyCoordinator.Department == "IMD" ? 201 : 0);
    }, 10);
    $scope.btnSaveValue = "Save";
    $scope.NewProposalDateApprovbyCoordinator = $.datepicker.formatDate('dd/mm/yy', new Date());
    $scope.ApprovalDatebyCoordinator = $.datepicker.formatDate('dd/mm/yy', new Date());

    $scope.GetProposalList = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "NewProposalApprovbyCoordinator/GetProposalList",
            params: { department: $scope.frmNewProposalApprovbyCoordinator.Department }
        }).then(function (response) {
            if (response.data != "") {
                $('#NewProposalApprovbyCoordinatorModal').modal('show');
                $scope.gridNewProposalApprovbyCoordinatorOptions.data = response.data;
            } else {
                toastr.warning("No Data Found!");
            }
        }, function () {
            toastr.warning("Error Occurred");
        });
    };

    $scope.GetProposalApprovbyCoordinatorList = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "NewProposalApprovbyCoordinator/GetProposalApprovbyCoordinatorList",
            params: { department: $scope.frmNewProposalApprovbyCoordinator.Department }
        }).then(function (response) {
            if (response.data != "") {
                $('#NewProposalApprovbyCoordinatorModal').modal('show');
                $scope.gridNewProposalApprovbyCoordinatorOptions.data = response.data;
            } else {
                toastr.warning("No Data Found!");
            }
        }, function () {
            toastr.warning("Error Occurred");
        });
    };

    var columnNewProposalApprovbyCoordinatorList = [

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
        { name: 'ApprovedDate', displayName: "ApprovedDate", visible: false, cellFilter: "FullDateTime" },
        { name: 'ApprovedByComments', displayName: "ApprovedByComments", visible: false }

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
    //function rowTemplate() {
    //    return '<div ng-dblclick="grid.appScope.rowDblClickComp(row)" >' +
    //        '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    //}
    function rowTemplate() {
        return '<div ng-class="{ \'grey\':row.entity.ApprovedStatus===\'OnHold\' }" ng-dblclick="grid.appScope.rowDblClickComp(row)" >' +
            '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    }
    $scope.rowDblClickComp = function (row) {
        $scope.Reset();
        $scope.uiID = row.entity.ProposalID;
        $scope.uiCode = row.entity.ProposalNo;
        $scope.NewProposalDateApprovbyCoordinator = $filter('FullDateTime')(row.entity.ProposalDate);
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
        if (row.entity.ApprovedStatus != undefined) {
            $scope.ApprovalStatusbyCoordinator = row.entity.ApprovedStatus;
            $scope.ApprovalDatebyCoordinator = $filter('FullDateTime')(row.entity.ApprovedDate);
            $scope.Comments = row.entity.ApprovedByComments;
        } else {
            $scope.ApprovalStatusbyCoordinator = "";
            $scope.ApprovalDatebyCoordinator = $.datepicker.formatDate('dd/mm/yy', new Date());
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
        $('#NewProposalApprovbyCoordinatorModal').modal('hide');
    };
    //var columnExistingProductList = [

    //    { name: 'ProposalMarBdDtlID', displayName: "ProposalMarBdDtlID", visible: false },
    //    { name: 'ProductName', displayName: "Product Name", width: "30%" },
    //    { name: 'StrengthCode', displayName: "Strength", width: "10%" },
    //    { name: 'PackSizeCode', displayName: "Pack Size Code", visible: false },
    //    //{ name: 'PackSizeName', displayName: "Pack Size", width: "10%", cellTemplate: '<div class="ui-grid-cell-contents pull-right" ng-click="grid.appScope.ProductInfoPopUP(row)"  >{{grid.getCellValue(row, col)}} </div>'},
    //    { name: 'PackSizeName', displayName: "Pack Size", width: "10%" },

    //    {
    //        name: 'CompanyCode',
    //        displayName: "CompanyCode",
    //        visible: false
    //    },
    //    { name: 'CompanyName', displayName: "Company", width: "30%" },
    //    { name: 'Price', displayName: "Price (Tk.)", width: "10%" }

    //];

    //$scope.gridExistingProductOptions = {
    //    enableCellEdit :false,
    //    enableFiltering: true,
    //    enableSorting: true,
    //    columnDefs: columnExistingProductList

    //};

    //var columnReferenceProductList = [
    //    { name: 'ProposalRefProdID', displayName: "ProposalRefProdID", visible: false },
    //    { name: 'ProductName', displayName: "Product Name", width: "30%" },
    //    { name: 'StrengthCode', displayName: "Strength", width: "10%" },
    //    { name: 'PackSizeCode', displayName: "Pack Size Code", visible: false },
    //    { name: 'PackSizeName', displayName: "Pack Size", width: "10%" },
    //    { name: 'CompanyCode', displayName: "Company", visible: false },
    //    { name: 'CompanyName', displayName: "Company Name", width: "30%" },
    //    { name: 'StorageCondition', displayName: "Storage Condition", width: "10%" },
    //    { name: 'Presentation', displayName: "Presentation", width: "10%" }
    //];

    //$scope.gridReferenceProductOptions = {
    //    enableCellEdit :false,
    //    enableFiltering: true,
    //    enableSorting: true,
    //    columnDefs: columnReferenceProductList

    //};
    $scope.SaveData = function () {
        $scope.SaveDb = {};
        $scope.SaveDb.ProposalID = $scope.uiID;
        $scope.SaveDb.ProposalNo = $scope.uiCode;
        $scope.SaveDb.Department = $scope.frmNewProposalApprovbyCoordinator.Department;
        $scope.SaveDb.ApprovedByComments = $scope.Comments;
        $scope.SaveDb.ApprovedStatus = $scope.ApprovalStatusbyCoordinator;
        $http({
            method: "post",
            url: MyApp.rootPath + "NewProposalApprovbyCoordinator/ApproveNewProductProposal",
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
    $scope.Reset = function () {
        $scope.uiID = "";
        $scope.uiCode = "";
        $scope.NewProposalApprovbyCoordinator = $.datepicker.formatDate('dd/mm/yy', new Date());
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
        //$scope.gridReferenceProductOptions.data = [];
        //$scope.gridExistingProductOptions.data = [];
        $scope.ApprovalStatusbyCoordinator = "";
        $scope.ApprovalDatebyCoordinator = $.datepicker.formatDate('dd/mm/yy', new Date());
        $scope.Comments = "";
    };
});