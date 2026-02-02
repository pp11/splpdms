app.controller("newProductProposalCtrl", function ($scope, $http, $filter, $timeout) {
    //$scope.EventPerm(1);
    $timeout(function () {
        $scope.EventPerm($scope.frmNewProductProposal.Department == "PMD" ? 1 : $scope.frmNewProductProposal.Department == "IMD" ? 200 : 0);
    }, 10);

    $scope.btnSaveValue = "Save";
    $scope.unitSalesChangeFunc = function () {
        
        $scope.UnitSalesMonth === "" ? $scope.UnitSalesYear = "" : $scope.UnitSalesYear = $scope.UnitSalesMonth * 12 ;

    };
   
    // var title = $scope.EventPerm(1);
    $scope.NewProductProposalDate = $.datepicker.formatDate('dd/mm/yy', new Date());
    var index = null;

    //********************Get Active Nature O fProduct List**************************************

    $http({
        method: "GET",
        url: MyApp.rootPath + "GenericInfo/GetActiveGenericInfoList"
    }).then(function (response) {
        $scope.GenericInfo = response.data;
    }, function () {
        toastr.warning("Error Occurred!");
        });
    //********************Get Active Nature O fProduct List**************************************

    $http({
        method: "GET",
        url: MyApp.rootPath + "ProductNature/GetActiveNatureOfProductList"
    }).then(function (response) {
        $scope.NatureOfProducts = response.data;
    }, function () {
        toastr.warning("Error Occurred!");
    });
    //****************************ActiveCurrencyList*********************************//


    $http({
        method: "GET",
        url: MyApp.rootPath + "CurrencyInfo/GetActiveCurrencyList"
    }).then(function (response) {
        $scope.CurrencyInfo = response.data;
    }, function () {
        toastr.warning("Error Occurred!");
    });
    //********************Get Active Strength List**************************************

    $http({
        method: "GET",
        url: MyApp.rootPath + "StrengthInfo/GetActiveStrengthInfoList"
    }).then(function (response) {
        $scope.Strengths = response.data;
    }, function () {
        toastr.warning("Error Occurred!");
    });

    //********************Get Active Therapeutic Class List**************************************
    $http({
        method: "GET",
        url: MyApp.rootPath + "TherapeuticInfo/GetActiveTherapeuticClassList"
    }).then(function (response) {
        $scope.TherapeuticClasses = response.data;
    }, function () {
        toastr.warning("Error Occurred!");
    });

    //********************Get Active Dosage Form List**************************************
    $http({
        method: "GET",
        url: MyApp.rootPath + "DosageFormInfo/GetActiveDosageFormList"
    }).then(function (response) {
        $scope.DosageForms = response.data;
    }, function () {
        toastr.warning("Error Occurred!");
    });

    //********************Get Active Pack Size List**************************************
    $http({
        method: "GET",
        url: MyApp.rootPath + "PackSizeInfo/GetActivePackSizeList"
    }).then(function (response) {
        $scope.PackSizes = response.data;
    }, function () {
        toastr.warning("Error Occurred!");
    });

    //********************Get Active Route Of Administration List**************************************
    $http({
        method: "GET",
        url: MyApp.rootPath + "RouteOfAdministration/GetActiveRouteOfAdministrationList"
    }).then(function (response) {
        $scope.RouteOfAdministrations = response.data;
    }, function () {
        toastr.warning("Error Occurred!");
    });

    //********************Get Active Packaging List**************************************
    $http({
        method: "GET",
        url: MyApp.rootPath + "PackagingModeInfo/GetActivePackagingList"
    }).then(function (response) {
        $scope.Packagings = response.data;
    }, function () {
        toastr.warning("Error Occurred!");
    });

    //********************Get Active Target Market List**************************************
    $http({
        method: "GET",
        url: MyApp.rootPath + "TargetMarketInfo/GetActiveTargetMarketInfoList"
    }).then(function (response) {
        $scope.Markets = response.data;
    }, function () {
        toastr.warning("Error Occurred!");
    });

    //********************Get Other Company Info**************************************

    $http({
        url: MyApp.rootPath + "CompanyInfo/GetOtherCompanyInfo",
        method: "GET"
    }).then(function mySuccess(response) {
        $scope.Companies = response.data;
    }, function myError(response) {
        $scope.color = response.statusText;
    });
    //******************** Existing Product List Grid**************************************
    var columnExistingProductList = [

        //{ name: 'ProposalMarBdDtlID', displayName: "ProposalMarBdDtlID", visible: false },
        { name: 'ProductName', displayName: "Product Name", width: "300" },
        { name: 'StrengthName', displayName: "Strength", width: "100" },
        { name: 'StrengthCode', displayName: "StrengthCode", visible: false },
        { name: 'PackSizeCode', displayName: "Pack Size Code", visible: false },
        //{ name: 'PackSizeName', displayName: "Pack Size", width: "10%", cellTemplate: '<div class="ui-grid-cell-contents pull-right" ng-click="grid.appScope.ProductInfoPopUP(row)"  >{{grid.getCellValue(row, col)}} </div>'},
        { name: 'PackSizeName', displayName: "Pack Size", width: "100" },

        {
            name: 'CompanyCode',
            displayName: "CompanyCode",
            visible: false
        },
        { name: 'CompanyName', displayName: "Company", width: "300" },
        { name: 'Price', displayName: "Price (Tk.)", width: "100" },
        {
            name: 'Action ', enableFiltering: false, enableSorting: false, width: "100",
            cellTemplate: '<div style="text-align:center;position: relative;width:100%;padding:2px 2px 2px 6px;"><button  class="btn btn-success btn-sm" ng-click="grid.appScope.editGridExistingProductOptionsRow(row)"><i class="fa fa-edit"></i>&nbspEdit</button></div>'
        },
        {
            name: 'Action', enableFiltering: false, enableSorting: false, width: "100",
            cellTemplate: '<div style="text-align:center;position: relative;width:100%;padding:2px 2px 2px 6px;"><button  class="btn btn-danger btn-sm" ng-click="grid.appScope.deleteGridExistingProductOptionsRow(row)"><i class="fa fa-remove"></i>&nbspRemove</button></div>'
        }
    ];

    $scope.gridExistingProductOptions = {
        enableCellEdit: false,
        enableFiltering: true,
        enableSorting: true,
        paginationPageSizes: [8, 16, 24],
        paginationPageSize: 8,
        enableColumnResizing: true,
        columnDefs: columnExistingProductList
    };
    $scope.gridExistingProductOptions.onRegisterApi = function (gridApi) {
        $scope.gridApi = gridApi;
    };

    $scope.showPopUpExistingProductOptions = function () {
        $scope.ExistProductNameModal = "";
        $scope.frmReferenceProduct.ExistStrengthModal = undefined;
        $scope.frmExistProduct.ExistPackSizeModal = undefined;
        $scope.ExistPriceModal = "";
        $scope.frmExistProduct.ExistCompanyModal = undefined;
        index = null;
        $('#existingProductModal').modal('show');
    }

    $scope.addItemGridExistingProductOptions = function () {
        if (index != null) {
            $scope.gridExistingProductOptions.data.splice(index, 1);
        }
        $scope.gridExistingProductOptions.data.push({ ProposalMarBdDtlID: $scope.ExistProductIDModal, ProductName: $scope.ExistProductNameModal, StrengthCode: $scope.frmReferenceProduct.ExistStrengthModal.StrengthCode, StrengthName: $scope.frmReferenceProduct.ExistStrengthModal.StrengthName, PackSizeName: $scope.frmExistProduct.ExistPackSizeModal.PackSizeName, PackSizeCode: $scope.frmExistProduct.ExistPackSizeModal.PackSizeCode, CompanyCode: $scope.frmExistProduct.ExistCompanyModal.CompanyCode, CompanyName: $scope.frmExistProduct.ExistCompanyModal.CompanyName, Price: $scope.ExistPriceModal });
        $scope.ExistProductNameModal = "";
        $scope.frmReferenceProduct.ExistStrengthModal = undefined;
        $scope.frmExistProduct.ExistPackSizeModal = undefined;
        $scope.ExistPriceModal = "";
        $scope.frmExistProduct.ExistCompanyModal = undefined;
        index = null;
        $('#existingProductModal').modal('hide');
    };

    $scope.editGridExistingProductOptionsRow = function (row) {
        $('#existingProductModal').modal('show');
        $scope.ExistProductNameModal = row.entity.ProductName;
        $scope.frmReferenceProduct.ExistStrengthModal = row.entity;
        $scope.ExistPackSizeModal = row.entity.PackSizeCode;
        $scope.ExistPriceModal = row.entity.Price;
        $scope.frmExistProduct.ExistPackSizeModal = row.entity;
        $scope.frmExistProduct.ExistCompanyModal = row.entity;
        index = $scope.gridExistingProductOptions.data.indexOf(row.entity);
    };
    $scope.deleteGridExistingProductOptionsRow = function (row) {
        //if (row.entity.ProposalMarBdDtlID != undefined) {
        //    $http({
        //        method: "POST",
        //        url: MyApp.rootPath + "NewProductProposal/DeleteExistingProduct",
        //        params: { proposalMarBdDtlID: row.entity.ProposalMarBdDtlID }
        //    }).then(function (response) {
        //        if (response.data.Status == "Yes") {
        //            OperationMsg(response.data.Mode);

        //        } else {
        //            toastr.error("Failed!");
        //        }

        //    });

        //}
        index = $scope.gridExistingProductOptions.data.indexOf(row.entity);
        $scope.gridExistingProductOptions.data.splice(index, 1);
    };

    //********************Get Active The rapeutic Class List**************************************

    var columnReferenceProductList = [
        // { name: 'ProposalRefProdID', displayName: "ProposalRefProdID", visible: false },
        { name: 'ProductName', displayName: "Product Name", width: "300" },
        { name: 'StrengthName', displayName: "Strength", width: "100" },
        { name: 'PackSizeCode', displayName: "Pack Size Code", visible: false },
        { name: 'PackSizeName', displayName: "Pack Size", width: "100" },
        //{ name: 'CompanyCode', displayName: "Company", visible: false },
        { name: 'CompanyName', displayName: "Company Name", width: "300" },
        { name: 'Currency', displayName: "Currency Code", visible: false },
        { name: 'CurrencyName', displayName: "Currency", visible: false, width: "110" },
        { name: 'StrengthCode', displayName: "StrengthCode", visible: false },
        { name: 'StorageCondition', displayName: "Storage Condition", width: "10%" },
        { name: 'Presentation', displayName: "Presentation", width: "100" },
        { name: 'PatentApprovalDate', displayName: "Patent Approval Date", width: "150" },
        { name: 'PatentExpiryDate', displayName: "Patent Expiry Date", width: "150" },
        {
            name: 'Action ', enableFiltering: false, enableSorting: false, width: "100",
            cellTemplate: '<div style="text-align:center;position: relative;width:100%;padding:2px 2px 2px 6px;"><button  class="btn btn-sm btn-success " ng-click="grid.appScope.editGridReferenceProductOptionsRow(row)"><i class="fa fa-edit"></i>&nbspEdit</button></div>'
        },
        {
            name: 'Action', enableFiltering: false, enableSorting: false, width: "100",
            cellTemplate: '<div style="text-align:center;position: relative;width:100%;padding:2px 2px 2px 6px;"><button  class="btn btn-danger btn-sm" ng-click="grid.appScope.deleteGridReferenceProductOptionsRow(row)"><i class="fa fa-remove"></i>&nbspRemove</button></div>'
        }
    ];

    $scope.gridReferenceProductOptions = {
        enableCellEdit: false,
        enableFiltering: true,
        enableSorting: true,
        enableColumnResizing: true,
        paginationPageSizes: [8, 16, 24],
        paginationPageSize: 8,
        columnDefs: columnReferenceProductList
    };

    $scope.showPopUpReferenceProductOptions = function () {
        $scope.referenceProductNameModal = "";
        $scope.referenceStrengthModal = "";

        $scope.frmReferenceProduct.referencePackSizeModal = undefined;
        $scope.frmReferenceProduct.referenceStrengthModal = undefined;
        $scope.referencePresentationModal = "";
        $scope.referenceCompanyModal = "";
        $scope.referenceStorageConditionModal = "";
        index = null;
        $('#referenceProdModal').modal('show');
    };
    $scope.addItemGridReferenceProductOptions = function () {
        if (index != null) {
            $scope.gridReferenceProductOptions.data.splice(index, 1);
        }
        $scope.gridReferenceProductOptions.data.push({
            ProposalRefProdID: $scope.referenceProductIDModal,
            ProductName: $scope.referenceProductNameModal,
            StrengthCode: $scope.frmReferenceProduct.referenceStrengthModal.StrengthCode,
            StrengthName: $scope.frmReferenceProduct.referenceStrengthModal.StrengthName,
            PackSizeCode: $scope.frmReferenceProduct.referencePackSizeModal.PackSizeCode,
            PackSizeName: $scope.frmReferenceProduct.referencePackSizeModal.PackSizeName,
            CompanyName: $scope.referenceCompanyModal,
            StorageCondition: $scope.referenceStorageConditionModal,
            Presentation: $scope.referencePresentationModal,
            PatentApprovalDate: $scope.frmReferenceProduct.PatentApprovalDate,
            PatentExpiryDate: $scope.frmReferenceProduct.PatentExpiryDate
        });
        $scope.referenceProductNameModal = "";
        $scope.frmReferenceProduct.referenceStrengthModal = undefined;
        //$scope.referencePackSizeModal = "";
        $scope.referencePackSizeModal = "";
        $scope.referenceStorageConditionModal = "";
        $scope.referencePresentationModal = "";
        $scope.referenceCompanyModal = "";
        $scope.referenceStorageConditionModal = "";
        index = null;
        $('#referenceProdModal').modal('hide');
    };
    $scope.editGridReferenceProductOptionsRow = function (row) {
        $('#referenceProdModal').modal('show');
        $scope.referenceProductIDModal = row.entity.ProposalRefProdID;
        $scope.referenceProductNameModal = row.entity.ProductName;
        $scope.frmReferenceProduct.referenceStrengthModal = row.entity;
        $scope.referencePackSizeModal = row.entity.PackSizeCode;
        $scope.referenceStorageConditionModal = row.entity.StorageCondition;
        $scope.referencePresentationModal = row.entity.Presentation;
        $scope.frmReferenceProduct.referencePackSizeModal = row.entity;
        $scope.referenceCompanyModal = row.entity.CompanyName;
        index = $scope.gridReferenceProductOptions.data.indexOf(row.entity);
    };

    $scope.deleteGridReferenceProductOptionsRow = function (row) {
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
        index = $scope.gridReferenceProductOptions.data.indexOf(row.entity);
        $scope.gridReferenceProductOptions.data.splice(index, 1);
    };
    //********************grid New Product Proposal Options**************************************
    var columnNewProductProposalList = [

        { name: 'ProposalNo', displayName: "Proposal No", width: "100" },
        { name: 'ProposalID', displayName: "ProposalID", visible: false },
        { name: 'ProposalDate', displayName: "Proposal Date", cellFilter: "FullDateTime", width: "100" },
        { name: 'NatureOfProduct', displayName: "NatureOfProduct", visible: false },
        { name: 'ProductNatureName', displayName: "Product Nature Name", visible: false },
        { name: 'TherapeuticClass', displayName: "TherapeuticClass", visible: false },
        { name: 'GenericStrength', displayName: "Generic & Strength", width: "200" },
        { name: 'TherapeuticName', displayName: "Therapeutic Class", width: "180" },

        { name: 'ValueCurrency', displayName: "Value Currency Code", visible: false },
        { name: 'PriceCurrency', displayName: "Price Currency Code", visible: false },
        { name: 'CurrencyName', displayName: "Currency", visible: false, width: "110" },
        { name: 'DosageForm', displayName: "DosageForm", visible: false },
        { name: 'DosageName', displayName: "Dosage Form", width: "100" },
        { name: 'Indication', displayName: "Indication", width: "200" },
        { name: 'PackSize', displayName: "PackSize", visible: false },
        { name: 'PackSizeName', displayName: "Pack Size", width: "100" },

        { name: 'RouteOfAdministration', displayName: "RouteOfAdministration", visible: false },
        { name: 'RouteOfAdminName', displayName: "Route Of Admin Name", visible: false },
        { name: 'ModeOfPackaging', displayName: "ModeOfPackaging", visible: false },
        { name: 'TargetMarketCode', displayName: "TargetMarketCode", visible: false },
        { name: 'PackagingName', displayName: "Packaging Name", visible: false },
        { name: 'TentativePriceRange', displayName: "TentativePriceRange", visible: false },
        { name: 'Reference', displayName: "Reference", visible: false },
        { name: 'UnitSalesMonth', displayName: "UnitSalesMonth", visible: false },
        { name: 'UnitSalesYear', displayName: "UnitSalesYear", visible: false },

        { name: 'ValueSalesYear', displayName: "ValueSalesYear", visible: false },
        { name: 'Remarks', displayName: "Remarks", visible: false },
        { name: 'ProposedByComments', displayName: "ProposedByComments", visible: false },
        { name: 'CheckedStatus', displayName: "Checked Status", width: "120" },
        { name: 'ApprovedStatus', displayName: "Approved Status", width: "120" },
        { name: 'CheckedDate', displayName: "CheckedDate", cellFilter: "FullDateTime", visible: false },
        { name: 'CheckedByComments', displayName: "CheckedByComments", visible: false }
        //{
        //    name: 'Delete',
        //    cellTemplate: '<button class="btn primary" ng-click="grid.appScope.deleteGridReferenceProductOptionsRow(row)">Delete</button>'
        //}
    ];

    $scope.gridNewProductProposalOptions = {
        enableFiltering: true,
        enableSorting: true,
        enableColumnResizing: true,
        paginationPageSizes: [8, 16, 24],
        paginationPageSize: 8,
        columnDefs: columnNewProductProposalList,
        rowTemplate: gridNewProductProposalRowTemplate()
    };

    function gridNewProductProposalRowTemplate() {
        return '<div ng-class="{ \'grey\':row.entity.CheckedStatus!=undefiened }" ng-dblclick="grid.appScope.gridNewProductProposalRowDblClickComp(row)" >' +
            '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';

    }
    $scope.gridNewProductProposalRowDblClickComp = function (row) {
        $scope.Reset();
        $scope.uiID = row.entity.ProposalID;
        $scope.uiCode = row.entity.ProposalNo;
        $scope.NewProductProposalDate = $filter('FullDateTime')(row.entity.ProposalDate);
        $scope.frmNewProductProposal.NatureOfProduct = row.entity.NatureOfProduct;
        $scope.frmNewProductProposal.TherapeuticClass = row.entity.TherapeuticClass;
        $scope.frmNewProductProposal.ValueCurrency = row.entity.ValueCurrency;
        $scope.frmNewProductProposal.PriceCurrency = row.entity.PriceCurrency;
        $scope.frmNewProductProposal.GenericStrength = row.entity.GenericStrength;
        $scope.Indication = row.entity.Indication;
        $scope.frmNewProductProposal.DosageForm = row.entity.DosageForm;

        $scope.frmNewProductProposal.PackSize = row.entity.PackSize;
        $scope.frmNewProductProposal.RouteOfAdministration = row.entity.RouteOfAdministration;
        $scope.frmNewProductProposal.Packaging = row.entity.ModeOfPackaging;
        $scope.frmNewProductProposal.Marketing = row.entity.TargetMarketCode;

        $scope.TentativePriceRange = row.entity.TentativePriceRange;
        $scope.Reference = row.entity.Reference;
        $scope.UnitSalesMonth = row.entity.UnitSalesMonth;

        $scope.UnitSalesYear = row.entity.UnitSalesYear;
        $scope.ValueSalesYear = row.entity.ValueSalesYear;
        $scope.Remarks = row.entity.Remarks;
        $scope.Comments = row.entity.ProposedByComments;

        $http({
            method: "GET",
            url: MyApp.rootPath + "NewProductProposal/GetExistingProductList",
            params: { proposalNo: row.entity.ProposalNo }
        }).then(function (response) {
            if (response.data != "") {
                $scope.gridExistingProductOptions.data = response.data;
            }
        }, function () {
            toastr.warning("Error Occurred");
        });

        $http({
            method: "GET",
            url: MyApp.rootPath + "NewProductProposal/GetReferenceProductList",
            params: { proposalNo: row.entity.ProposalNo }
        }).then(function (response) {
            if (response.data != "") {
                $scope.gridReferenceProductOptions.data = response.data;
            }
        }, function () {
            toastr.warning("Error Occurred");
        });
        $scope.btnSaveValue = "Update";
        $('#NewProductProposalModal').modal('hide');
    };

    //********************Ge tNew Product Proposal List**************************************
    $scope.GetNewProductProposalList = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "NewProductProposal/GetNewProductProposalList",
            params: { department: $scope.frmNewProductProposal.Department }
        }).then(function (response) {
            if (response.data != "") {
                $('#NewProductProposalModal').modal('show');
                $scope.gridNewProductProposalOptions.data = response.data;
            } else {
                toastr.warning("No Data Found!");
            }
        }, function () {
            toastr.warning("Error Occurred");
        });
    };

    //********************Save Function**************************************

    $scope.SaveData = function () {
        $scope.SaveDb = {};
        $scope.SaveDb.Department = $scope.frmNewProductProposal.Department;
        $scope.SaveDb.ProposalID = $scope.uiID;
        $scope.SaveDb.ProposalNo = $scope.uiCode;
        //$scope.SaveDb.ProposalDate = new Date($scope.NewProductProposalDate);
        $scope.SaveDb.NatureOfProduct = $scope.frmNewProductProposal.NatureOfProduct;
        $scope.SaveDb.TherapeuticClass = $scope.frmNewProductProposal.TherapeuticClass;
        $scope.SaveDb.ValueCurrency = $scope.frmNewProductProposal.ValueCurrency;
        $scope.SaveDb.PriceCurrency = $scope.frmNewProductProposal.PriceCurrency;
        $scope.SaveDb.GenericStrength = $scope.frmNewProductProposal.GenericStrength;
        $scope.SaveDb.Indication = $scope.Indication;
        $scope.SaveDb.DosageForm = $scope.frmNewProductProposal.DosageForm;

        $scope.SaveDb.PackSize = $scope.frmNewProductProposal.PackSize;
        $scope.SaveDb.RouteOfAdministration = $scope.frmNewProductProposal.RouteOfAdministration;
        $scope.SaveDb.ModeOfPackaging = $scope.frmNewProductProposal.Packaging;
        $scope.SaveDb.TargetMarketCode = $scope.frmNewProductProposal.Marketing;

        $scope.SaveDb.TentativePriceRange = $scope.TentativePriceRange;
        $scope.SaveDb.Reference = $scope.Reference;
        $scope.SaveDb.UnitSalesMonth = $scope.UnitSalesMonth;

        $scope.SaveDb.UnitSalesYear = $scope.UnitSalesYear;
        $scope.SaveDb.ValueSalesYear = $scope.ValueSalesYear;
        $scope.SaveDb.Remarks = $scope.Remarks;
        $scope.SaveDb.ProposedByComments = $scope.Comments;

        var existingProductData = $scope.gridExistingProductOptions.data;
        var referenceProductData = $scope.gridReferenceProductOptions.data;

        if (existingProductData.length === 0) {
            toastr.error("Enter Data for Existing Product!");
            return;
        }

        //if (existingProductData.length > 0) {
        //    for (var i = existingProductData.length - 1; i >= 0; i--) {
        //        if ((existingProductData[i].ProductName == "") || (existingProductData[i].StrengthCode == "") || (existingProductData[i].PackSizeCode == "") || (existingProductData[i].CompanyCode == "") || (existingProductData[i].Price == "")) {
        //            //isValid = false;
        //            toastr.warning("Enter your value according to the field!");
        //            return false;
        //        }
        //    }
        //}

        if (referenceProductData.length === 0) {
            toastr.error("Enter Data for Reference Product!");
            return;
        }

        //if (referenceProductData.length > 0) {
        //    for (var i = referenceProductData.length - 1; i >= 0; i--) {
        //        if ((referenceProductData[i].ProductName == "") || (referenceProductData[i].StrengthCode == "") || (referenceProductData[i].PackSizeCode == "") || (referenceProductData[i].CompanyCode == "") || (referenceProductData[i].StorageCondition == "") || (referenceProductData[i].Presentation == "")) {
        //            //isValid = false;
        //            toastr.warning("Enter your value according to the field!");
        //            return false;
        //        }
        //    }
        //}

        //alert($scope.MenuName);

        $http({
            method: "post",
            url: MyApp.rootPath + "NewProductProposal/InsertOrUpdateNewProductProposal",
            datatype: "json",
            data: { proposalMst: $scope.SaveDb, proposalMarketBdDtl: existingProductData, proposalReferenceDtl: referenceProductData, formName: $scope.FormTitle, deptName: $scope.MenuName }
        }).then(function (response) {
            if (response.data.Status === "Yes") {
                OperationMsg(response.data.Mode);
                $scope.uiCode = response.data.Code;
                $scope.uiID = response.data.ID;
                $scope.btnSaveValue = "Update";
            } else {
                toastr.error("Error Saving Data!");
            }
        });
    };

    //********************Reset Function**************************************
    $scope.Reset = function () {
        $scope.uiID = "";
        $scope.uiCode = "";
        $scope.NewProductProposalDate = $.datepicker.formatDate('dd/mm/yy', new Date());
        $scope.frmNewProductProposal.NatureOfProduct = undefined;
        $scope.frmNewProductProposal.TherapeuticClass = undefined;
        $scope.frmNewProductProposal.ValueCurrency = undefined;
        $scope.frmNewProductProposal.PriceCurrency = undefined;
        $scope.frmNewProductProposal.GenericStrength = undefined;
        $scope.Indication = "";
        $scope.frmNewProductProposal.DosageForm = undefined;

        $scope.frmNewProductProposal.PackSize = undefined;
        $scope.frmNewProductProposal.RouteOfAdministration = undefined;
        $scope.frmNewProductProposal.Packaging = undefined;
        $scope.frmNewProductProposal.Marketing = undefined;

        $scope.TentativePriceRange = "";
        $scope.Reference = "";
        $scope.UnitSalesMonth = "";

        $scope.UnitSalesYear = "";
        $scope.ValueSalesYear = "";
        $scope.Remarks = "";
        $scope.gridReferenceProductOptions.data = [];
        $scope.gridExistingProductOptions.data = [];
        $scope.btnSaveValue = "Save";
    };
});