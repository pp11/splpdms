app.controller("TSDItemSourcingCtrl", function ($scope, $http, $filter) {
    $scope.EventPerm(44);
    $scope.btnSaveValue = "Save";
    $scope.isDisabled = false;
    $scope.EntryDate = $.datepicker.formatDate('dd/mm/yy', new Date());
    var index = "";
    $scope.GetTSDItemSourcingList = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "TSDItemSourcing/GetTSDItemSourcingList"
        }).then(function (response) {
            if (response.data != "") {
                $('#TSDItemSourcingModal').modal('show');
                $scope.gridTSDItemSourcingOptions.data = response.data;
            } else {
                toastr.warning("No Data Found!");
            }
        }, function () {
            toastr.warning("Error Occurred");
        });
    }

    $scope.GetProposalInfo = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "TSDItemSourcing/GetProductProposalListForSourcing"
        }).then(function (response) {
            if (response.data != "") {
                $('#AllProposalModal').modal('show');
                $scope.gridAllProposalOptions.data = response.data;
            } else {
                toastr.warning("No Data Found!");
            }
        }, function () {
            toastr.warning("Error Occurred");
        });
    };

    var columnAllProposalList = [
        { name: 'Department', displayName: "Department", width: "80" },
        { name: 'ProposalNo', displayName: "Proposal No", width: "90" },
        { name: 'ProposalID', displayName: "ProposalID", visible: false },
        { name: 'ProposalDate', displayName: "Proposal Date", cellFilter: "FullDateTime", width: "100" },
        { name: 'NatureOfProduct', displayName: "NatureOfProduct", visible: false },
        { name: 'ProductNatureName', displayName: "Product Nature Name", visible: false },
        { name: 'GenericStrength', displayName: "Generic & Strength", width: "300" },
        { name: 'TherapeuticClass', displayName: "TherapeuticClass", visible: false },
        { name: 'TherapeuticName', displayName: "Therapeutic Class", width: "300" },

        { name: 'DosageForm', displayName: "DosageForm", visible: false },
        { name: 'DosageName', displayName: "Dosage Form", width: "100" },
        { name: 'Indication', displayName: "Indication", visible: false },
        { name: 'PackSize', displayName: "PackSize", visible: false },
        { name: 'PackSizeName', displayName: "Pack Size", visible: false },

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
        { name: 'ProposedByComments', displayName: "ProposedByComments", visible: false },
        { name: 'CheckedStatus', displayName: "CheckedStatus", visible: false },
        { name: 'CheckedDate', displayName: "CheckedDate", cellFilter: "FullDateTime", visible: false },
        { name: 'CheckedByComments', displayName: "CheckedByComments", visible: false }
        //{
        //    name: 'Delete',
        //    cellTemplate: '<button class="btn primary" ng-click="grid.appScope.deleteGridReferenceProductOptionsRow(row)">Delete</button>'
        //}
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
        //$scope.uiID = row.entity.VendorSelectID;
        $scope.uiCode = row.entity.ProposalNo;
        //$scope.NewProductProposalDate = $filter('FullDateTime')(row.entity.ProposalDate);
        //$scope.frmNewProductProposal.NatureOfProduct = row.entity.NatureOfProduct;
        //$scope.frmNewProductProposal.TherapeuticClass = row.entity.TherapeuticClass;

        $scope.GenericStrength = row.entity.GenericStrength;
        //$scope.Indication = row.entity.Indication;
        $scope.DosageForm = row.entity.DosageName;
        $scope.TherapeuticClass = row.entity.TherapeuticName;

        //$scope.frmNewProductProposal.PackSize = row.entity.PackSize;
        //$scope.frmNewProductProposal.RouteOfAdministration = row.entity.RouteOfAdministration;
        //$scope.frmNewProductProposal.Packaging = row.entity.ModeOfPackaging;

        //$scope.TentativePriceRange = row.entity.TentativePriceRange;
        //$scope.Reference = row.entity.Reference;
        //$scope.UnitSalesMonth = row.entity.UnitSalesMonth;

        //$scope.UnitSalesYear = row.entity.UnitSalesYear;
        //$scope.ValueSalesYear = row.entity.ValueSalesYear;
        //$scope.Remarks = row.entity.Remarks;
        //$scope.Comments = row.entity.ProposedByComments;

        $http({
            method: "POST",
            url: MyApp.rootPath + "TSDProjectWiseVendorInformation/GetTSDProjectWiseItemInfoByProposalNo",
            datatype: "json",
            data: { ProposalNo: $scope.uiCode }
        }).then(function (response) {
            $scope.ItemType = response.data;
        }, function () {
            toastr.warning("Error Occurred!");
        });
        //$http({
        //           method: "POST",
        //           url: MyApp.rootPath + "TSDProjectWiseVendorInformation/GetTSDProjectWiseVendorInfoByProposalNo",
        //           datatype: "json",
        //           data: { ProposalNo: $scope.uiCode }
        //       }).then(function (response) {
        //           $scope.ItemType = response.data;
        //       }, function () {
        //           toastr.warning("Error Occurred!");
        //           });

        $('#AllProposalModal').modal('hide');
    };
    $scope.GetItemVendorInfo = function () {
        $http({
            method: "POST",
            url: MyApp.rootPath + "TSDProjectWiseVendorInformation/GetTSDProjectWiseVendorInfoByItemTypeCode",
            datatype: "json",
            data: { ItemTypeCode: $scope.frmTSDItemSourcing.ItemType.ItemTypeCode, ProposalNo: $scope.uiCode }
        }).then(function (response) {
            $scope.TSDProjectWiseVendorInfoes = response.data;
        }, function () {
            toastr.warning("Error Occurred!");
        });
        //var a = $scope.TSDProjectWiseVendorInfoes;
        //$scope.ItemType;
        //$scope.SelectDate = $filter('FullDateTime')($scope.ItemType.SelectDate);
        // //$scope.frmTSDItemSourcing.ItemType = row.entity.ItemType;

        // $scope.ItemDetails = $scope.ItemType.ItemDetails;
        // $scope.Specifications = $scope.ItemType.ItemSpecification;
        // $scope.frmTSDItemSourcing.PackSize = $scope.ItemType.PackSize;

        // $scope.MOQ = $scope.ItemType.MOQ;
        // // $scope.Price = row.entity.Price;

        // // $scope.frmTSDItemSourcing.Currency = row.entity.Currency;
        // $scope.ManufacturingName = $scope.ItemType.ManufacturerName;
        // // $scope.ManufacturingEmail = row.entity.ManufacturereEmail;

        // $scope.SupplierName = $scope.ItemType.SupplierName;
        // //$scope.SupplierEmail = row.entity.SupplierEmail;
        // $scope.LocalAgentName = $scope.ItemType.LocalAgentName;
        // // $scope.LocalAgentEmail = row.entity.LocalAgentEmail;
        // $scope.ContactNo = $scope.ItemType.VendorContactNo;
        // $scope.frmTSDItemSourcing.Country = $scope.ItemType.Country;
    }

    $scope.GetTSDProjectWiseVendorInfo = function () {
        $scope.EntryDate = $filter('FullDateTime')($scope.frmTSDItemSourcing.ItemDetails.SelectDate);
        //$scope.frmTSDItemSourcing.ItemType = row.entity.ItemType;

        //$scope.ItemDetails = $scope.frmTSDItemSourcing.ItemDetails.ItemDetails;
        $scope.Specifications = $scope.frmTSDItemSourcing.ItemDetails.ItemSpecification;
        $scope.PackSize = $scope.frmTSDItemSourcing.ItemDetails.PackSize;

        $scope.MOQ = $scope.frmTSDItemSourcing.ItemDetails.MOQ;

        //$http({
        //    method: "POST",
        //    url: MyApp.rootPath + "TSDProjectWiseVendorInformation/GetVendorInfoByItemDetails",
        //    datatype: "json",
        //    data: { ItemTypeCode: $scope.frmTSDItemSourcing.ItemType.ItemTypeCode, ProposalNo: $scope.uiCode, ItemDetails: $scope.frmTSDItemSourcing.ItemDetails.ItemDetails }
        //}).then(function (response) {
        //    $scope.Manufacturers = response.data;
        //}, function () {
        //    toastr.warning("Error Occurred!");
        //});

        $scope.ManufacturingName = $scope.frmTSDItemSourcing.ItemDetails.ManufacturerName;

        $scope.SupplierName = $scope.frmTSDItemSourcing.ItemDetails.SupplierName;

        $scope.LocalAgentName = $scope.frmTSDItemSourcing.ItemDetails.LocalAgentName;

        $scope.ContactNo = $scope.frmTSDItemSourcing.ItemDetails.VendorContactNo;
        $scope.Country = $scope.frmTSDItemSourcing.ItemDetails.CountryName;
    }

    //$scope.GetVendorInfo = function () {
    //    //$scope.frmTSDItemSourcing.Manufacturer = $scope.frmTSDItemSourcing.ItemDetails;

    //    $scope.SupplierName = $scope.frmTSDItemSourcing.Manufacturer.SupplierName;

    //    $scope.LocalAgentName = $scope.frmTSDItemSourcing.Manufacturer.LocalAgentName;

    //    $scope.ContactNo = $scope.frmTSDItemSourcing.Manufacturer.VendorContactNo;
    //    $scope.Country = $scope.frmTSDItemSourcing.Manufacturer.CountryName;
    //}

    var columnTSDItemSourcingList = [

        {
            name: 'SourcingMstID', displayName: "SourcingMstID", visible: false
        },
        { name: 'Department', displayName: "Department", width: "80" },
        { name: 'ProposalNo', displayName: "Proposal No", width: "90" },
        // { name: 'ProjectNo', displayName: "ProjectNo", visible: true, width: "10" },
        { name: 'GenericStrength', displayName: "Generic & Strength", width: "300" },
        { name: 'TherapeuticName', displayName: "Therapeutic Class", width: "200" },
        { name: 'DosageName', displayName: "Dosage Form", width: "150" },
        { name: 'SelectDate', displayName: "Entry Date", cellFilter: "FullDateTime", width: "100" },
        { name: 'ItemTypeCode', displayName: "Item Code", visible: false },
        { name: 'ItemTypeName', displayName: "Item Type", width: "150" },
        { name: 'ItemDetails', displayName: "Item Details", width: "200" },
        { name: 'ItemSpecification', displayName: "Item Specification", visible: false },
        { name: 'PackSize', displayName: "Pack Size", visible: false },
        { name: 'MOQ', displayName: "MOQ", visible: false },
        //{ name: 'Price', displayName: "Price", width: "30" },
        //{ name: 'Currency', displayName: "Currency", visible: true, width: "10" },
        { name: 'ManufacturerName', displayName: "Manufacturer Name", width: "90" },

        //{ name: 'ManufacturereEmail', displayName: "ManufacturereEmail", visible: true, width: "10" },
        { name: 'SupplierName', displayName: "Supplier Name", width: "90" },

        //{ name: 'SupplierEmail', displayName: "Supplier Email", visible: true, width: "10" },
        { name: 'LocalAgentName', displayName: "Local Agent Name", width: "90" },
        //{ name: 'LocalAgentEmail', displayName: "Local Agent Email", visible: true, width: "10" },
        { name: 'VendorContactNo', displayName: "Vendor Contract No", visible: false },
        { name: 'Country', displayName: "CountryCode", visible: false },
        { name: 'CountryName', displayName: "Country", width: "70" },
        { name: 'SourcingStartDate', displayName: "SourcingStartDate", cellFilter: "FullDateTime", visible: false },

        //{ name: 'SupplierEmail', displayName: "Supplier Email", visible: true, width: "10" },
        { name: 'SourcingEndDate', displayName: "SourcingEndDate", cellFilter: "FullDateTime", visible: false },
        //{ name: 'LocalAgentEmail', displayName: "Local Agent Email", visible: true, width: "10" },
        { name: 'Status', displayName: "Status", visible: false },
        { name: 'Remarks', displayName: "Remarks", visible: false }

        //{
        //    name: 'Delete',
        //    cellTemplate: '<button class="btn primary" ng-click="grid.appScope.deleteGridReferenceProductOptionsRow(row)">Delete</button>'
        //}
    ];

    $scope.gridTSDItemSourcingOptions = {
        enableFiltering: true,
        enableSorting: true,
        enableColumnResizing: true,
        paginationPageSizes: [8, 16, 24],
        paginationPageSize: 8,
        columnDefs: columnTSDItemSourcingList,
        rowTemplate: rowTSDItemSourcingTemplate()
    };
    //function rowTemplate() {
    //    return '<div ng-dblclick="grid.appScope.rowDblClickComp(row)" >' +
    //        '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    //}
    function rowTSDItemSourcingTemplate() {
        return '<div  ng-dblclick="grid.appScope.rowDblClickTSDItemSourcing(row)" >' +
            '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    }
    $scope.rowDblClickTSDItemSourcing = function (row) {
        $scope.Reset();
        $scope.uiID = row.entity.SourcingMstID;
        $scope.uiCode = row.entity.ProposalNo;

        $scope.GenericStrength = row.entity.GenericStrength;
        $scope.DosageForm = row.entity.DosageName;
        $scope.TherapeuticClass = row.entity.TherapeuticName;

        $scope.EntryDate = $filter('FullDateTime')(row.entity.SelectDate);
        $scope.frmTSDItemSourcing.ItemType = row.entity;

        $scope.frmTSDItemSourcing.ItemDetails = row.entity;
        $scope.Specifications = row.entity.ItemSpecification;
        $scope.PackSize = row.entity.PackSize;

        $scope.MOQ = row.entity.MOQ;
        // $scope.Price = row.entity.Price;

        // $scope.frmTSDItemSourcing.Currency = row.entity.Currency;
        $scope.ManufacturingName = row.entity.ManufacturerName;
        // $scope.ManufacturingEmail = row.entity.ManufacturereEmail;

        $scope.SupplierName = row.entity.SupplierName;
        //$scope.SupplierEmail = row.entity.SupplierEmail;
        $scope.LocalAgentName = row.entity.LocalAgentName;
        // $scope.LocalAgentEmail = row.entity.LocalAgentEmail;
        $scope.ContactNo = row.entity.VendorContactNo;
        $scope.Country = row.entity.CountryName;
        $scope.SourcingStartDate = $filter('FullDateTime')(row.entity.SourcingStartDate);
        $scope.SourcingEndDate = $filter('FullDateTime')(row.entity.SourcingEndDate);
        $scope.Status = row.entity.Status;
        $scope.Remarks = row.entity.Remarks;
        $scope.isDisabled = true;
        $scope.btnSaveValue = "Update";
        $http({
            method: "POST",
            url: MyApp.rootPath + "TSDItemSourcing/GetFeedbackAndResponse",
            datatype: "json",
            data: { SourcingMstID: $scope.uiID }
            //data: { tSDItemSourcingMSTDb: $scope.TSDItemSourcingDb, tSDItemSourcingDtlDb: gridFeedbackResponseOptions }
        }).then(function (response) {
            if (response.data.length > 0) {
                $scope.gridFeedbackResponseOptions.data = response.data;
            } else {
                $scope.gridFeedbackResponseOptions.data = [];
            }
        });

        $('#TSDItemSourcingModal').modal('hide');
    };
    var columnFeedbackResponse = [

        { name: 'FactoryFeedback', displayName: "Factory Feedback", width: "300" },
        { name: 'FactoryFeedbackDate', displayName: "Factory Feedback Date", width: "130" },
        { name: 'TsdResponse', displayName: "TSD Response", width: "300" },
        { name: 'TsdResponseDate', displayName: "TSD Response Date", width: "130" },

        {
            name: 'Action ', enableFiltering: false, enableSorting: false, width: "100",
            cellTemplate: '<div style="text-align:center;position: relative;width:100%;padding:2px 2px 2px 6px;"><button  class="btn btn-success btn-sm" ng-click="grid.appScope.editGridFeedbackResponseOptionsRow(row)"><i class="fa fa-edit"></i>&nbspEdit</button></div>'
        },
        {
            name: 'Action', enableFiltering: false, enableSorting: false, width: "100",
            cellTemplate: '<div style="text-align:center;position: relative;width:100%;padding:2px 2px 2px 6px;"><button  class="btn btn-danger btn-sm" ng-click="grid.appScope.deleteGridFeedbackResponseOptionsRow(row)"><i class="fa fa-remove"></i>&nbspRemove</button></div>'
        }
    ];

    $scope.gridFeedbackResponseOptions = {
        enableFiltering: true,
        enableCellEditing: false,
        enableSorting: true,
        enableColumnResizing: true,
        paginationPageSizes: [8, 16, 24],
        paginationPageSize: 8,
        columnDefs: columnFeedbackResponse
    };
    $scope.showFeedbackResponseOptions = function () {
        $scope.FactoryFeedbackModal = "";
        $scope.FactoryFeedbackDateModal = "";
        $scope.TsdResponseModal = "";
        $scope.TsdResponseDateModal = "";
        //$scope.SourcingDtlIDModal= "";
        index = null;
        $('#FeedbackResponseModal').modal('show');
    };

    $scope.addItemGridFeedbackResponseOptions = function () {
        //var fDate = new Date($scope.FactoryFeedbackDateModal);
        //var tDate = new Date($scope.TsdResponseDateModal);
        var startDate = new Date($scope.FactoryFeedbackDateModal.split("/").reverse().join("-"));
        var fDate = (startDate.getMonth() + 1) + '/' + startDate.getDate() + '/' + startDate.getFullYear();
        var endDate = new Date($scope.TsdResponseDateModal.split("/").reverse().join("-"));
        var tDate = (endDate.getMonth() + 1) + '/' + endDate.getDate() + '/' + endDate.getFullYear();
        var todayDate = new Date();
        if (startDate > endDate) {
            toastr.warning("Factory Feedback Date  Cannot be Greater Than Tsd Response Date !");
            return false;
        }

        //if (startDate > todayDate) {
        //    toastr.warning("Factory Feedback Date  Cannot be Greater Than Present Date !");
        //    return false;
        //}
        if (endDate > todayDate) {
            toastr.warning("Tsd Response Date  Cannot be Greater Than Present Date !");
            return false;
        }

        if (index != null) {
            $scope.gridFeedbackResponseOptions.data.splice(index, 1);
        }
        //var factoryFeedbackDateModal = convertToJSONDate($scope.FactoryFeedbackDateModal);
        //var tsdResponseDateModal = convertToJSONDate($scope.TsdResponseDateModal);
        $scope.gridFeedbackResponseOptions.data.push({
            FactoryFeedback: $scope.FactoryFeedbackModal, FactoryFeedbackDate: $scope.FactoryFeedbackDateModal,
            TsdResponse: $scope.TsdResponseModal, TsdResponseDate: $scope.TsdResponseDateModal
        });
        $scope.FactoryFeedbackModal = "";
        $scope.FactoryFeedbackDateModal = "";
        $scope.TsdResponseModal = "";
        $scope.TsdResponseDateModal = "";
        //$scope.SourcingDtlIDModal= "";
        index = null;
        $('#FeedbackResponseModal').modal('hide');
    };
    //function convertToJSONDate(strDate) {
    //    var splitted = strDate.split("/");
    //    //var dt = new Date(splitted[2],splitted[0],splitted[1]);
    //    var newDate = new Date(Date.UTC(splitted[2], splitted[0], splitted[1]));
    //    return '/Date(' + newDate.getTime() + ')/';
    //}

    $scope.editGridFeedbackResponseOptionsRow = function (row) {
        $('#FeedbackResponseModal').modal('show');
        $scope.FactoryFeedbackModal = row.entity.FactoryFeedback;
        $scope.FactoryFeedbackDateModal = row.entity.FactoryFeedbackDate;
        $scope.TsdResponseModal = row.entity.TsdResponse;
        $scope.TsdResponseDateModal = row.entity.TsdResponseDate;
        // $scope.SourcingDtlIDModal = row.entity.SourcingDtlID;

        index = $scope.gridFeedbackResponseOptions.data.indexOf(row.entity);
    };
    $scope.deleteGridFeedbackResponseOptionsRow = function (row) {
        index = $scope.gridFeedbackResponseOptions.data.indexOf(row.entity);
        $scope.gridFeedbackResponseOptions.data.splice(index, 1);
    };
    //function rowTemplate() {
    //    return '<div ng-dblclick="grid.appScope.rowDblClickComp(row)" >' +
    //        '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    //}

    $scope.SaveData = function () {
        //alert($scope.EndDate);
        var startDate = new Date($scope.SourcingStartDate.split("/").reverse().join("-"));
        var sourcingStartDate = (startDate.getMonth() + 1) + '/' + startDate.getDate() + '/' + startDate.getFullYear();
        var endDate = new Date($scope.SourcingEndDate.split("/").reverse().join("-"));
        var sourcingEndDate = (endDate.getMonth() + 1) + '/' + endDate.getDate() + '/' + endDate.getFullYear();

        if (!CompareDate($scope.SourcingStartDate, $scope.SourcingEndDate, "greater")) {
            //toastr.error("Failed!");
            return false;
        }

        $scope.TSDItemSourcingDb = {};
        $scope.TSDItemSourcingDb.SourcingMstID = $scope.uiID;
        $scope.TSDItemSourcingDb.ProposalNo = $scope.uiCode;
        $scope.TSDItemSourcingDb.VendorSelectID = $scope.frmTSDItemSourcing.ItemDetails.VendorSelectID;
        //$scope.SaveDb.ProposalDate = new Date($scope.NewProductProposalDate);
        //$scope.SaveDb.SelectDate = $scope.EntryDate;
        $scope.TSDItemSourcingDb.ItemType = $scope.frmTSDItemSourcing.ItemType.ItemTypeCode;

        $scope.TSDItemSourcingDb.ItemDetails = $scope.frmTSDItemSourcing.ItemDetails.ItemDetails;
        $scope.TSDItemSourcingDb.ItemSpecification = $scope.Specifications;
        $scope.TSDItemSourcingDb.PackSize = $scope.PackSize;
        $scope.TSDItemSourcingDb.MOQ = $scope.MOQ;
        //$scope.TSDItemSourcingDb.SourcingStartDate = $scope.SourcingStartDate;
        $scope.TSDItemSourcingDb.SourcingStartDate = sourcingStartDate;
        // $scope.TSDItemSourcingDb.SourcingEndDate = $scope.SourcingStartDate;
        //$scope.TSDItemSourcingDb.SourcingEndDate = $scope.SourcingEndDate;
        $scope.TSDItemSourcingDb.SourcingEndDate = sourcingEndDate;
        $scope.TSDItemSourcingDb.Status = $scope.Status;
        $scope.TSDItemSourcingDb.Remarks = $scope.Remarks;
        var gridFeedbackResponseOptions = $scope.gridFeedbackResponseOptions.data;
        $http({
            method: "post",
            url: MyApp.rootPath + "TSDItemSourcing/InsertOrUpdateTSDItemSourcingMST",
            datatype: "json",
            //data: { proposalMst: $scope.SaveDb, proposalMarketBdDtl: existingProductData, proposalReferenceDtl: referenceProductData }
            data: { tSDItemSourcingMSTDb: $scope.TSDItemSourcingDb, tSDItemSourcingDtlDb: gridFeedbackResponseOptions, formName: $scope.FormTitle, deptName: $scope.MenuName }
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

        $scope.GenericStrength = "";
        $scope.DosageForm = "";

        $scope.SelectDate = $.datepicker.formatDate('dd/mm/yy', new Date());
        $scope.frmTSDItemSourcing.ItemType = undefined;

        $scope.ItemDetails = "";
        $scope.Specifications = "";
        $scope.PackSize = "";

        $scope.MOQ = "";
        //$scope.Price = "";

        // $scope.frmTSDItemSourcing.Currency = undefined;
        $scope.ManufacturingName = "";
        //$scope.ManufacturingEmail = "";
        $scope.frmTSDItemSourcing.ItemDetails = undefined;
        $scope.SupplierName = "";
        //$scope.SupplierEmail = "";
        $scope.LocalAgentName = "";
        //$scope.LocalAgentEmail = "";
        $scope.ContactNo = "";
        $scope.Country = "";
        $scope.SourcingStartDate = "";
        $scope.SourcingEndDate = "";
        $scope.Status = "";
        $scope.Remarks = "";
        $scope.TherapeuticClass = "";
        $scope.gridFeedbackResponseOptions.data = [];
    };
});