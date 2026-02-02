app.controller("myCtrl", function ($scope, $http, $filter) {
    $scope.EventPerm(9);
    $scope.btnSaveValue = "Save";

    $scope.GetProposalList = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "ManufacturingFeasibility/GetProposalListForManufactureFeasibility"
        }).then(function (response) {
            if (response.data.length > 0) {
                $('#ProposalInfoModal').modal('show');
                $scope.gridProposalInfoOptions.data = response.data;
            } else {
                toastr.warning("No Data Found!");
            }
        }, function () {
            toastr.warning("Error Occurred");
        });
    };

    var proposalUnitColumnList = [
        { name: 'UnitSelectMstID', displayName: "UnitSelectMstID", visible: false },
        { name: 'Department', displayName: "Department", width: "80" },
        { name: 'ProposalNo', displayName: "Proposal No", width: "100" },
        { name: 'ProposalID', displayName: "ProposalID", visible: false },
        { name: 'ProposalDate', displayName: "Proposal Date", cellFilter: "FullDateTime", width: "120" },
        { name: 'ProductNatureName', displayName: "Product Nature Name", visible: false },
        { name: 'TherapeuticClass', displayName: "TherapeuticClass", visible: false },
        { name: 'GenericStrength', displayName: "Generic & Strength", width: "200" },
        { name: 'TherapeuticName', displayName: "Therapeutic Class", width: "150" },

        { name: 'Indication', displayName: "Indication", width: "200" },
        { name: 'DosageForm', displayName: "DosageForm", visible: false },
        { name: 'DosageName', displayName: "Dosage Form", width: "100" },

        { name: 'PackSize', displayName: "PackSize", visible: false },
        { name: 'PackSizeName', displayName: "Pack Size", width: "100" },

        { name: 'RouteOfAdministration', displayName: "RouteOfAdministration", visible: false },
        { name: 'RouteOfAdminName', displayName: "Route Of Admin Name", visible: false },
        { name: 'ModeOfPackaging', displayName: "ModeOfPackaging", visible: false },
        { name: 'PackagingName', displayName: "Packaging Name", visible: false },
        { name: 'TentativePriceRange', displayName: "TentativePriceRange", visible: false },
        { name: 'Reference', displayName: "Reference", visible: false },
        { name: 'UnitSalesMonth', displayName: "UnitSalesMonth", visible: false },
        { name: 'UnitSalesYear', displayName: "UnitSalesYear", visible: false }
    ];

    $scope.gridProposalInfoOptions = {
        enableFiltering: true,
        enableSorting: true,
        //enableHorizontalScrollbar: true,
        //enableVerticalScrollbar: true,
        enableColumnResizing: true,
        paginationPageSizes: [8, 16, 24],
        paginationPageSize: 8,
        columnDefs: proposalUnitColumnList,
        rowTemplate: rowTemplateSearch()
    };

    function rowTemplateSearch() {
        return '<div ng-class="{ \'grey\':row.entity.ApprovedStatus!=undefiened }" ng-dblclick="grid.appScope.rowDblClickCompSearch(row)" >' +
            '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    }

    $scope.rowDblClickCompSearch = function (row) {
        $scope.Reset();
        //$scope.uiID = row.entity.UnitSelectMstID;
        //$scope.uiCode = row.entity.UnitSelectMstID;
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

    $http({
        method: "GET",
        url: MyApp.rootPath + "DosageFormInfo/GetActiveDosageFormList"
    }).then(function (response) {
        $scope.DosageForms = response.data;
    }, function () {
        toastr.warning("Error Occurred!");
    });

    $http({
        method: "GET",
        url: MyApp.rootPath + "PackagingModeInfo/GetActivePackagingList"
    }).then(function (response) {
        $scope.Packagings = response.data;
    }, function () {
        toastr.warning("Error Occurred!");
    });

    $http({
        method: "GET",
        url: MyApp.rootPath + "PackSizeInfo/GetActivePackSizeList"
    }).then(function (response) {
        $scope.PackSizes = response.data;
    }, function () {
        toastr.warning("Error Occurred!");
    });

    $scope.SaveData = function () {
        $scope.SaveDb = {};

        $scope.SaveDb.ManufacturingFeasibilityMstID = $scope.uiID;
        $scope.SaveDb.ProposalNo = $scope.ProposalNo;
        $scope.SaveDb.NameOfAPI = $scope.NameOfAPI;
        $scope.SaveDb.CompendialRM = $scope.CompendialRM;
        $scope.SaveDb.CompendialProduct = $scope.CompendialProduct;
        $scope.SaveDb.ProposedSalesForeCast = $scope.ProposedSalesForeCast;
        $scope.SaveDb.CapacityOfProduction = $scope.CapacityOfProduction;
        $scope.SaveDb.StorageCondition = $scope.StorageCondition;

        $scope.SaveDb.RldProductName = $scope.RldProductName;
        $scope.SaveDb.RldAPI = $scope.RldAPI;
        $scope.SaveDb.RldManufacturer = $scope.RldManufacturer;
        $scope.SaveDb.RldStrengthCode = $scope.RldStrengthCode;
        $scope.SaveDb.RldDosageFormCode = $scope.frmManufacturingFeasibilityStudy.RldDosageFormCode;
        $scope.SaveDb.RldModeOfPackaging = $scope.frmManufacturingFeasibilityStudy.RldModeOfPackaging;
        $scope.SaveDb.RldPackSize = $scope.frmManufacturingFeasibilityStudy.RldPackSize;
        $scope.SaveDb.RldReferences = $scope.RldReferences;
        $scope.SaveDb.RldStorageCondition = $scope.RldStorageCondition;

        $scope.SaveDb.FirstMarketedCompany = $scope.FirstMarketedCompany;
        $scope.SaveDb.FirstMarketedTradeName = $scope.FirstMarketedTradeName;

        $scope.SaveDb.RiskAssessment = $scope.RiskAssessment;

        $http({
            method: "post",
            url: MyApp.rootPath + "ManufacturingFeasibility/InsertOrUpdateManufactureFeasibility",
            datatype: "json",
            data: { mfs: $scope.SaveDb, formName: $scope.FormTitle, deptName: $scope.MenuName }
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
        $scope.ProposalNo = "";
        $scope.uiID = "";
        $scope.GenericStrength = "";
        $scope.DosageForm = "";
        $scope.TherapeuticClass = "";
        $scope.StrengthCode = "";
        $scope.PackSize = "";

        $scope.NameOfAPI = "";
        $scope.CompendialRM = "";
        $scope.CompendialProduct = "";
        $scope.ProposedSalesForeCast = "";
        $scope.CapacityOfProduction = "";
        $scope.StorageCondition = "";
        $scope.RldStorageCondition = "";
        $scope.RldProductName = "";
        $scope.RldAPI = "";
        $scope.RldManufacturer = "";
        $scope.RldStrengthCode = "";
        $scope.frmManufacturingFeasibilityStudy.RldDosageFormCode = "";
        $scope.frmManufacturingFeasibilityStudy.RldModeOfPackaging = "";
        $scope.frmManufacturingFeasibilityStudy.RldPackSize = "";
        $scope.RldReferences = "TechnicalPapers";

        $scope.FirstMarketedCompany = "";
        $scope.FirstMarketedTradeName = "";
        $scope.btnSaveValue = "Save";
        $scope.RiskAssessment = "";
    }

    $scope.GetProposalManufactureList = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "ManufacturingFeasibility/GetProposalManufactureList"
        }).then(function (response) {
            if (response.data !== "" && response.data.length > 0) {
                $('#ManufactureModal').modal('show');
                $scope.gridManufactureOptions.data = response.data;
            } else {
                toastr.warning("No Data Found!");
            }
        }, function () {
            toastr.warning("Error Occurred");
        });
    };

    var manufactureColumnList = [
        { name: 'ManufacturingFeasibilityMstID', displayName: "ManufacturingFeasibilityMstID", visible: false },
        { name: 'Department', displayName: "Department", width: "80" },
        { name: 'ProposalNo', displayName: "Proposal No", width: "100" },
        { name: 'ProposalID', displayName: "ProposalID", visible: false },
        { name: 'DosageForm', displayName: "Product Nature Name", visible: false },
        { name: 'GenericStrength', displayName: "Generic & Strength", width: "300" },
        { name: 'TherapeuticName', displayName: "Therapeutic Class", width: "200" },
        { name: 'PackagingName', displayName: "PackagingName", visible: false },
        { name: 'DosageName', displayName: "Dosage Form", width: "100" },
        { name: 'PackSizeName', displayName: "Pack Size", width: "100" },

        { name: 'NameOfAPI', displayName: "API Name", width: "180" },
        { name: 'CompendialRM', displayName: "CompendialRM", visible: false },
        { name: 'CompendialProduct', displayName: "CompendialProduct", visible: false },
        { name: 'ProposedSalesForeCast', displayName: "ProposedSalesForeCast", visible: false },
        { name: 'CapacityOfProduction', displayName: "CapacityOfProduction", visible: false },
        { name: 'StorageCondition', displayName: "StorageCondition", visible: false },
        { name: 'RldProductName', displayName: "Rld Product Name", width: "150" },
        { name: 'RldAPI', displayName: "Rld API", width: "150" },

        { name: 'RldManufacturer', displayName: "RldManufacturer", visible: false },
        { name: 'RldStrengthCode', displayName: "RldStrengthCode", visible: false },
        { name: 'RldDosageFormCode', displayName: "RldDosageFormCode", visible: false },
        { name: 'RldModeOfPackaging', displayName: "RldModeOfPackaging", visible: false },
        { name: 'RldPackSize', displayName: "RldPackSize", visible: false },
        { name: 'RldStorageCondition', displayName: "RldStorageCondition", visible: false },
        { name: 'FirstMarketedCompany', displayName: "FirstMarketedCompany", visible: false },
        { name: 'FirstMarketedTradeName', displayName: "FirstMarketedTradeName", visible: false },
        { name: 'RiskAssessment', displayName: "RiskAssessment", visible: false }
    ];

    $scope.gridManufactureOptions = {
        enableFiltering: true,
        enableSorting: true,
        //enableHorizontalScrollbar: true,
        //enableVerticalScrollbar: true,
        enableColumnResizing: true,
        paginationPageSizes: [8, 16, 24],
        paginationPageSize: 8,
        columnDefs: manufactureColumnList,
        rowTemplate: rowTemplate()
    };

    function rowTemplate() {
        return '<div ng-class="{ \'grey\':row.entity.ApprovedStatus!=undefiened }" ng-dblclick="grid.appScope.rowDblClickComp(row)" >' +
            '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    }

    $scope.rowDblClickComp = function (row) {
        $scope.Reset();
        $scope.ProposalNo = row.entity.ProposalNo;
        $scope.uiID = row.entity.ManufacturingFeasibilityMstID;
        $scope.GenericStrength = row.entity.GenericStrength;
        $scope.DosageForm = row.entity.DosageForm;
        $scope.TherapeuticClass = row.entity.TherapeuticClass;
        $scope.StrengthCode = row.entity.StrengthCode;
        $scope.PackSize = row.entity.PackSizeName;

        $scope.NameOfAPI = row.entity.NameOfAPI;
        $scope.CompendialRM = row.entity.CompendialRM;
        $scope.CompendialProduct = row.entity.CompendialProduct;
        $scope.ProposedSalesForeCast = row.entity.ProposedSalesForeCast;
        $scope.CapacityOfProduction = row.entity.CapacityOfProduction;
        $scope.StorageCondition = row.entity.StorageCondition;
        $scope.RldStorageCondition = row.entity.RldStorageCondition;
        $scope.RldProductName = row.entity.RldProductName;
        $scope.RldAPI = row.entity.RldAPI;
        $scope.RldManufacturer = row.entity.RldManufacturer;
        $scope.RldStrengthCode = row.entity.RldStrengthCode;
        $scope.frmManufacturingFeasibilityStudy.RldDosageFormCode = row.entity.RldDosageFormCode;
        $scope.frmManufacturingFeasibilityStudy.RldModeOfPackaging = row.entity.RldModeOfPackaging;
        $scope.frmManufacturingFeasibilityStudy.RldPackSize = row.entity.RldPackSize;
        $scope.RldReferences = row.entity.RldReferences;

        $scope.FirstMarketedCompany = row.entity.FirstMarketedCompany;
        $scope.FirstMarketedTradeName = row.entity.FirstMarketedTradeName;

        $scope.RiskAssessment = row.entity.RiskAssessment;
        $scope.btnSaveValue = "Update";
        $('#ManufactureModal').modal('hide');
    };
});