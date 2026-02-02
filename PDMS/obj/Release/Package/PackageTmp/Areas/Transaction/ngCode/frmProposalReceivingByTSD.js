app.controller("proposalReceivingByTSDCtrl", function ($scope, $http, $filter) {
    $scope.EventPerm(21);
    $scope.btnSaveValue = "Save";
    $scope.NewProposalReceivingByTSDDate = $.datepicker.formatDate('dd-mm-yy', new Date());
    $scope.GetApprovedProposalList = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "ProposalReceivingByTSD/GetApprovedProposalList"
        }).then(function (response) {
            if (response.data != "") {
                $('#ApprovedProposalModal').modal('show');
                $scope.gridApprovedProposalOptions.data = response.data;
            } else {
                toastr.warning("No Data Found!");
            }
        }, function () {
            toastr.warning("Error Occurred");
        });
    };

    var columnApprovedProposalList = [

        { name: 'ProposalNo', displayName: "ProposalNo" },
        { name: 'ProposalID', displayName: "ProposalID" },
        { name: 'ProposalDate', displayName: "ProposalDate", cellFilter: "FullDateTime" },
        { name: 'NatureOfProduct', displayName: "NatureOfProduct", visible: false },
        { name: 'ProductNatureName', displayName: "ProductNatureName", visible: false },

        { name: 'TherapeuticClass', displayName: "TherapeuticClass", visible: false },
        { name: 'TherapeuticName', displayName: "TherapeuticName" },

        { name: 'GenericStrength', displayName: "GenericStrength", visible: false },
        { name: 'Indication', displayName: "Indication", visible: false },
        { name: 'DosageForm', displayName: "DosageForm", visible: false },
        { name: 'DosageName', displayName: "DosageName" },

        { name: 'PackSize', displayName: "PackSize", visible: false },
        { name: 'PackSizeName', displayName: "PackSizeName", visible: false },

        { name: 'RouteOfAdministration', displayName: "RouteOfAdministration", visible: false },
        { name: 'RouteOfAdminName', displayName: "RouteOfAdminName", visible: false },

        { name: 'ModeOfPackaging', displayName: "ModeOfPackaging", visible: false },
        { name: 'PackagingName', displayName: "PackagingName", visible: false },

        { name: 'TentativePriceRange', displayName: "TentativePriceRange", visible: false },
        { name: 'Reference', displayName: "Reference", visible: false },
        { name: 'UnitSalesMonth', displayName: "UnitSalesMonth", visible: false },
        { name: 'UnitSalesYear', displayName: "UnitSalesYear", visible: false },

        { name: 'ValueSalesYear', displayName: "ValueSalesYear", visible: false },
        { name: 'Remarks', displayName: "Remarks", visible: false }

    ];

    $scope.gridApprovedProposalOptions = {
        enableFiltering: true,
        enableSorting: true,
        enableColumnResizing: true,
        columnDefs: columnApprovedProposalList,
        rowTemplate: rowTemplateAp()
    };
    function rowTemplateAp() {
        return '<div ng-dblclick="grid.appScope.rowDblClickAp(row)" >' +
            '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    }

    $scope.rowDblClickAp = function (row) {
        $scope.Reset();
        $scope.uiID = row.entity.ProposalID;
        $scope.uiCode = row.entity.ProposalNo;
        $scope.ProposalReceivingByTSDDate = $filter('FullDateTime')(row.entity.ProposalDate);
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
        $('#ApprovedProposalModal').modal('hide');
    };

    var columnCompanyList = [
        { name: 'CompanyID', displayName: "ID", visible: false },
        { name: 'CompanyCode', displayName: "Company Code" },
        { name: 'CompanyName', displayName: "Company Name" },
        { name: 'Address', displayName: "Address" },
        { name: 'Status', displayName: "Status" }
    ];

    $scope.gridAssignCompanyDtlOptions = {
        enableFiltering: true,
        enableSorting: true,
        columnDefs: columnCompanyList,
        rowTemplate: rowTemplate(),
        onRegisterApi: function (gridApi) {
            $scope.gridCompanyOptions = gridApi;
        }
    };

    function rowTemplate() {
        return '<div ng-dblclick="grid.appScope.rowDblClickComp(row)" >' +
            '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    }

    $scope.rowDblClickComp = function (row) {
        $scope.Reset();
        $scope.CompanyName = row.entity.CompanyName;
        $scope.CompanyCode = row.entity.CompanyCode;
        $scope.CompanyAddress = row.entity.Address;
        $scope.CompanyStatus = row.entity.Status;
        $scope.CompanyID = row.entity.CompanyID;
        $scope.btnSaveValue = "Update";
        $('#companyInfoModal').modal('hide');
    };

    $scope.SaveData = function () {
        $scope.SaveDb = {};
        $scope.SaveDb.CompanyName = $scope.CompanyName;
        $scope.SaveDb.CompanyCode = $scope.CompanyCode;
        $scope.SaveDb.Address = $scope.CompanyAddress;
        $scope.SaveDb.Status = $scope.CompanyStatus;
        $scope.SaveDb.CompanyID = $scope.CompanyID;

        if ($scope.CompanyID == '' || typeof $scope.CompanyID == 'undefined') {
            $http({
                method: "post",
                url: MyApp.rootPath + "CompanyInfo/InsertCompanyInfo",
                datatype: "json",
                data: JSON.stringify($scope.SaveDb)
            }).then(function (response) {
                if (response.data.Status == "Yes") {
                    OperationMsg(response.data.Mode);
                    $scope.CompanyCode = response.data.Code;
                    $scope.CompanyID = response.data.ID;
                } else {
                    toastr.error("Failed!");
                }
            });
        } else {
            $http({
                method: "post",
                url: MyApp.rootPath + "CompanyInfo/UpdateCompanyInfo",
                datatype: "json",
                data: JSON.stringify($scope.SaveDb)
            }).then(function (response) {
                if (response.data.Status == "Yes") {
                    OperationMsg(response.data.Mode);
                    $scope.CompanyCode = response.data.Code;
                    $scope.CompanyID = response.data.ID;
                } else {
                    toastr.error("Failed!");
                }
            });
        }
    };

    $scope.Reset = function () {
        $scope.CompanyName = "";
        $scope.CompanyCode = "";
        $scope.CompanyAddress = "";
        $scope.CompanyStatus = "";
        $scope.CompanyID = "";
        $scope.btnSaveValue = "Save";
    };
});