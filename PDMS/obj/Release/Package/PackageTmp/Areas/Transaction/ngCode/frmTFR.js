app.controller("TFRCtrl", function ($scope, $http, $filter) {
    $scope.EventPerm(46);
    $scope.btnSaveValue = "Save";
    $scope.isDisabled = false;
    $scope.errorClass = false;
    $scope.fieldsetHasError = '';
    $scope.PreparedDate = $.datepicker.formatDate('dd/mm/yy', new Date());
    $scope.TfrDate = $.datepicker.formatDate('dd/mm/yy', new Date());
    var index = null;
    //****************************ActiveCurrencyList*********************************//
    $http({
        method: "GET",
        url: MyApp.rootPath + "CurrencyInfo/GetActiveCurrencyList"
    }).then(function (response) {
        $scope.CurrencyInfo = response.data;
    }, function () {
        toastr.warning("Error Occurred!");
    });
    //*****************Active Country List************

    $http({
        method: "GET",
        url: MyApp.rootPath + "CountryInfo/GetActiveCountryList"
    }).then(function (response) {
        if (response.data !== "") {
            $scope.Country = response.data;
        } else {
            toastr.warning("No Data Found!");
        }
    }, function () {
        toastr.warning("Error Occurred");
    });

    $scope.GetProposalInfo = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "TFR/GetAllProposalFromMFR"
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

    $scope.GetTFRList = function() {
        $http({
            method: "GET",
            url: MyApp.rootPath + "TFR/GetTFRList"
        }).then(function(response) {
                if (response.data.length > 0) {
                    $('#TFRModal').modal('show');
                    $scope.gridTFROptions.data = response.data;
                } else {
                    toastr.warning("No Data Found!");
                }
            },
            function() {
                toastr.warning("Error Occurred");
            });
    };

    $scope.GetSRCIngrList = function (TfrMstID) {
        $http({
            method: "POST",
            url: MyApp.rootPath + "TFR/GetSRCIngrList",
            data: { TfrMstID: TfrMstID }
        }).then(function (response) {
            if (response.data !== "") {
                //$('#TFRModal').modal('show');
                $scope.gridSrcIngredientsOptions.data = response.data;
            } else {
                toastr.warning("No Data Found!");
            }
        }, function () {
            toastr.warning("Error Occurred");
        });
    }

    var columnSrcIngredientsList = [
        // { name: 'TfrDtlID', displayName: "TfrDtlID", visible:false },
        { name: 'IngrdientName', displayName: "Ingredient Name", width: "200" },
        { name: 'CountryCode', displayName: "CountryCode", width: "30%", visible: false },
        { name: 'CountryName', displayName: "Country of Origin", width: "120" },
        { name: 'ManufacturerName', displayName: "Manufacturer Name", width: "200" },
        { name: 'SupplierName', displayName: "Supplier Name", width: "200" },
        { name: 'LocalAgentName', displayName: "Local Agent ", width: "200" },
        { name: 'Price', displayName: "Price", width: "100" },
        { name: 'MOQ', displayName: "MOQ", width: "100" },
        { name: 'Currency', displayName: "Currency", visible: false  },
        {
            name: 'Action ', enableFiltering: false, enableSorting: false, width: "100",
            cellTemplate: '<button class="btn btn-success btn-sm" ng-click="grid.appScope.editGridSrcIngredientsOptions(row)"><i class="fa fa-edit"></i>&nbspEdit</button>'
        },
        {
            name: 'Action', enableFiltering: false, enableSorting: false, width: "10%",
            cellTemplate: '<button class="btn btn-danger btn-sm" ng-click="grid.appScope.deleteGridSrcIngredientsOptions(row)"><i class="fa fa-remove"></i>&nbspDelete</button>'
        }
    ];

    $scope.gridSrcIngredientsOptions = {
        enableCellEdit: false,
        enableFiltering: true,
        enableSorting: true,
        enableColumnResizing: true,
        columnDefs: columnSrcIngredientsList
        //rowTemplate: rowTemplate()
    };

    $scope.showPopUpSrcIngredientsOptions = function () {
        //$scope.gridReferenceProductOp
        $scope.frmExistProduct.IngrdientNameModal = undefined;
        $scope.frmExistProduct.CountryModal = undefined;
        $scope.frmExistProduct.Currency = undefined;
        $scope.ManufacturerNameModal = "";
        $scope.SupplierNameModal = "";
        $scope.LocalAgentNameModal = "";
        $scope.PriceModal = "";
        $scope.MOQModal = "";
        //$scope.frmReferenceProduct.referenceCompanyModal = undefined;
        $('#SrcIngredientsModal').modal('show');
    };
    $scope.ItemGridSrcIngredientsOptionsValidation = function () {
        if (($scope.ManufacturerNameModal === "" || $scope.ManufacturerNameModal === undefined) &&
            ($scope.SupplierNameModal === "" || $scope.SupplierNameModal === undefined) &&
            ($scope.LocalAgentNameModal === "" || $scope.LocalAgentNameModal === undefined)) {
            $scope.errorClass = true;
            return false;
        } else {
            $scope.errorClass = false;
            return true;
        }
    }
    $scope.addItemGridSrcIngredientsOptions = function () {
        if (!$scope.ItemGridSrcIngredientsOptionsValidation()) {
            toastr.warning("Enter your value according to the field!");
            return false;
        };
        if (index !== null) {
            $scope.gridSrcIngredientsOptions.data.splice(index, 1);
        }
        $scope.gridSrcIngredientsOptions.data.push({
            IngrdientName: $scope.frmExistProduct.IngrdientNameModal.IngrdientName,
            ManufacturerName: $scope.ManufacturerNameModal,
            CountryCode: $scope.frmExistProduct.CountryModal.CountryCode,
            CountryName: $scope.frmExistProduct.CountryModal.CountryName,
            Currency: $scope.frmExistProduct.Currency,
            SupplierName: $scope.SupplierNameModal,
            LocalAgentName: $scope.LocalAgentNameModal,
            Price: $scope.PriceModal,
            MOQ: $scope.MOQModal
        });
        $scope.fieldsetHasError = '';
        //$scope.IngrdientNameModal = "";
        $scope.ManufacturerNameModal = "";
        $scope.frmExistProduct.IngrdientNameModal= undefined;
        $scope.frmExistProduct.CountryModal = undefined;
        $scope.frmExistProduct.Currency = undefined;
        $scope.SupplierNameModal = "";
        $scope.LocalAgentNameModal = "";
        $scope.PriceModal = "";
        $scope.MOQModal = "";
        //$scope.frmReferenceProduct.referenceCompanyModal = undefined;
        $('#SrcIngredientsModal').modal('hide');
    };

    $scope.editGridSrcIngredientsOptions = function (row) {
        $('#SrcIngredientsModal').modal('show');
        $scope.frmExistProduct.Currency = row.entity.Currency;
        $scope.frmExistProduct.IngrdientNameModal = row.entity;
        $scope.ManufacturerNameModal = row.entity.ManufacturerName;
        $scope.frmExistProduct.CountryModal = row.entity;
        $scope.SupplierNameModal = row.entity.SupplierName;
        $scope.LocalAgentNameModal = row.entity.LocalAgentName;
        //$scope.referencePresentationModal = row.entity.Presentation;
        $scope.PriceModal = row.entity.Price;
        $scope.MOQModal = row.entity.MOQ;
        index = $scope.gridSrcIngredientsOptions.data.indexOf(row.entity);
    };
    $scope.deleteGridSrcIngredientsOptions = function (row) {
        //if (row.entity.ProposalRefProdID != undefined) {
        //    $http({
        //        method: "POST",
        //        url: MyApp.rootPath + "NewProductProposal/DeleteReferenceProduct",
        //        params: { proposalRefProdID: row.entity.ProposalRefProdID }
        //    }).then(function (response) {
        //        if (response.data.Status == "Yes") {
        //            OperationMsg(response.data.Mode);

        //        } else {
        //            toastr.error("Failed!");
        //        }

        //    });
        //}
        index = $scope.gridSrcIngredientsOptions.data.indexOf(row.entity);
        $scope.gridSrcIngredientsOptions.data.splice(index, 1);
    };

    var columnAllProposalList = [
        { name: 'Department', displayName: "Department", width: "100" },
        { name: 'ProposalNo', displayName: "Proposal No", width: "200" },
        { name: 'ProposalID', displayName: "ProposalID", visible: false },
        { name: 'GenericStrength', displayName: "Generic & Strength", width: "400" },
        { name: 'DosageName', displayName: "Dosage Form", width: "250" }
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
        $scope.uiCode = row.entity.ProposalNo;
        $scope.GenericStrength = row.entity.GenericStrength;
        $scope.DosageName = row.entity.DosageName;
        $scope.GetItemVendorInfo();

        //---no usage---------//
        //$http({
        //    method: "POST",
        //    url: MyApp.rootPath + "TSDProjectWiseVendorInformation/GetTSDProjectWiseItemInfoByProposalNo",
        //    datatype: "json",
        //    data: { ProposalNo: $scope.uiCode }
        //}).then(function (response) {
        //    $scope.ItemType = response.data;
        //}, function () {
        //    toastr.warning("Error Occurred!");
        //});

        $('#AllProposalModal').modal('hide');
    };

    var columnTFRList = [

        { name: 'TfrMstID', displayName: "TfrMstID", visible: false, width: "10" },
        { name: 'Department', displayName: "Department", width: "80" },
        { name: 'ProposalNo', displayName: "Proposal No", visible: true, width: "100" },
        { name: 'TfrDate', displayName: "TFR Entry Date", cellFilter: "FullDateTime", width: "120" },
        { name: 'GenericStrength', displayName: "Generic & Strength", visible: true, width: "200" },
        { name: 'DosageName', displayName: "Dosage Form", width: "130" },
        { name: 'CapabilityOfPlant', displayName: "Plant Capability", visible: true, width: "120" },
        { name: 'CommentsOfTSD', displayName: "TSD Comments", visible: true, width: "130" },
        { name: 'PreparedBy', displayName: "Prepared By", visible: false, width: "100" },
        { name: 'PreparedDate', displayName: "Prepared Date", cellFilter: "FullDateTime", visible: false, width: "100" },
        { name: 'ApprovedStatus', displayName: "Approved Status", visible: false },
        { name: 'ApprovedBy', displayName: "Approved By", visible: false },
        { name: 'ApprovedDate', displayName: "Approved Date", cellFilter: "FullDateTime", visible: false },
        { name: 'Status', displayName: "Status", width: "80" }
    ];

    $scope.gridTFROptions = {
        enableFiltering: true,
        enableSorting: true,
        enableColumnResizing: true,
        paginationPageSizes: [8, 16, 24],
        paginationPageSize: 8,
        columnDefs: columnTFRList,
        rowTemplate: rowTFRTemplate()
    };

    function rowTFRTemplate() {
        return '<div  ng-dblclick="grid.appScope.rowDblClickTFR(row)" >' +
            '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    }

    $scope.rowDblClickTFR = function (row) {
        $scope.Reset();
        $scope.uiID = row.entity.TfrMstID;
        $scope.uiCode = row.entity.ProposalNo;
        $scope.GenericStrength = row.entity.GenericStrength;
        $scope.DosageName = row.entity.DosageName;
        $scope.TfrDate = $filter('FullDateTime')(row.entity.TfrDate);
        $scope.CapabilityOfPlant = row.entity.CapabilityOfPlant;
        $scope.CommentsOfTSD = row.entity.CommentsOfTSD;
        $scope.PreparedBy = row.entity.PreparedBy;
        $scope.PreparedDate = $filter('FullDateTime')(row.entity.PreparedDate);
        $scope.Status = row.entity.Status;

        $scope.GetSRCIngrList(row.entity.TfrMstID);
        $scope.isDisabled = true;
        $scope.btnSaveValue = "Update";
        $scope.GetItemVendorInfo();
        $('#TFRModal').modal('hide');
    };

    $scope.SaveData = function () {
        //alert($scope.EndDate);

        $scope.TFRDb = {};
        $scope.TFRDb.TfrMstID = $scope.uiID;
        $scope.TFRDb.ProposalNo = $scope.uiCode;
        $scope.TFRDb.TfrDate = $scope.TfrDate;
        $scope.TFRDb.CapabilityOfPlant = $scope.CapabilityOfPlant;
        $scope.TFRDb.CommentsOfTSD = $scope.CommentsOfTSD;
        $scope.TFRDb.PreparedBy = $scope.PreparedBy;
        $scope.TFRDb.PreparedDate = $scope.PreparedDate;
        $scope.TFRDb.Status = $scope.Status;

        var TFRDtlDb = $scope.gridSrcIngredientsOptions.data;
        if (TFRDtlDb.length > 0) {
            $scope.fieldsetHasError = '';
        } else {
            toastr.warning("Enter your value according to the field!");
            $scope.fieldsetHasError = 'fieldsetHasError';
            return false;
        }
        $http({
            method: "post",
            url: MyApp.rootPath + "TFR/InsertOrUpdateTFRMST",
            datatype: "json",
            //data: { proposalMst: $scope.SaveDb, proposalMarketBdDtl: existingProductData, proposalReferenceDtl: referenceProductData }
            data: { TFRMstDb: $scope.TFRDb, TFRDtlDb: TFRDtlDb, formName: $scope.FormTitle, deptName: $scope.MenuName }
        }).then(function (response) {
            if (response.data.Status == "Yes") {
                OperationMsg(response.data.Mode);
                //$scope.uiCode = response.data.Code;
                $scope.uiID = response.data.ID;
                $scope.btnSaveValue = "Update";
                $scope.isDisabled = true;
            } else {
                toastr.error("Failed!");
            }
        });
    };

    $scope.Reset = function () {
        $scope.btnSaveValue = "Save";
        $scope.isDisabled = false;
        $scope.uiID = "";
        $scope.uiCode = "";
        $scope.errorClass = false;
        $scope.GenericStrength = "";
        $scope.DosageName = "";
        $scope.Status = "Active";
        $scope.fieldsetHasError = '';
        $scope.TfrDate = $.datepicker.formatDate('dd/mm/yy', new Date());
        $scope.CapabilityOfPlant = "";

        $scope.CommentsOfTSD = "";
        $scope.PreparedBy = "";
        $scope.PreparedDate = $.datepicker.formatDate('dd/mm/yy', new Date());
        $scope.TSDProjectWiseVendorInfos = [];
        $scope.gridSrcIngredientsOptions.data = [];
    };


    $scope.GetItemVendorInfo = function () {
        $http({
            method: "POST",
            url: MyApp.rootPath + "TFR/GetTsdProjectWiseVendorInfoByProposalNo",
            datatype: "json",
            data: { ProposalNo: $scope.uiCode }
        }).then(function (response) {
            $scope.TSDProjectWiseVendorInfos = response.data;
        }, function (error) {
            toastr.warning("Error Occurred!");
        });
    };
    $scope.GetTSDProjectWiseVendorInfo = function () {
        $scope.MOQModal = $scope.frmExistProduct.IngrdientNameModal.MOQ;
        $scope.PriceModal = $scope.frmExistProduct.IngrdientNameModal.Price;
        $scope.ManufacturerNameModal = $scope.frmExistProduct.IngrdientNameModal.ManufacturerName;
        $scope.SupplierNameModal = $scope.frmExistProduct.IngrdientNameModal.SupplierName;
        $scope.LocalAgentNameModal = $scope.frmExistProduct.IngrdientNameModal.LocalAgentName;
        $scope.frmExistProduct.CountryModal = $scope.frmExistProduct.IngrdientNameModal;
        $scope.frmExistProduct.Currency = $scope.frmExistProduct.IngrdientNameModal.Currency;
    };
});