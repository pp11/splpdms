app.controller("TFRApprovalCtrl", function ($scope, $http, $filter) {
    $scope.EventPerm(50);
    $scope.btnSaveValue = "Save";
    $scope.isDisabled = false;
    $scope.ApprovalDate = $.datepicker.formatDate('dd/mm/yy', new Date());
    $scope.TFRApprovalDate = $.datepicker.formatDate('dd/mm/yy', new Date());

    //$http({
    //    method: "GET",
    //    url: MyApp.rootPath + "CountryInfo/GetActiveCountryList"
    //}).then(function (response) {
    //    if (response.data != "") {
    //        $scope.Country = response.data;
    //    } else {
    //        toastr.warning("No Data Found!");
    //    }
    //}, function () {
    //    toastr.warning("Error Occurred");
    //});

    //$scope.GetProposalInfo = function () {
    //    $http({
    //        method: "GET",
    //        url: MyApp.rootPath + "TFRApproval/GetAllProposalFromMFR"
    //    }).then(function (response) {
    //        if (response.data != "") {
    //            $('#AllProposalModal').modal('show');
    //            $scope.gridAllProposalOptions.data = response.data;
    //        } else {
    //            toastr.warning("No Data Found!");
    //        }
    //    }, function () {
    //        toastr.warning("Error Occurred");
    //    });

    //};

    $scope.GetNotApprovedTFRList = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "TFRApproval/GetNotApprovedTFRList"
        }).then(function (response) {
            if (response.data != "") {
                $('#TFRApprovalModal').modal('show');
                $scope.gridTFRApprovalOptions.data = response.data;
            } else {
                toastr.warning("No Data Found!");
            }
        }, function () {
            toastr.warning("Error Occurred");
        });
    }

    $scope.GetApprovedTFRList = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "TFRApproval/GetApprovedTFRList"
        }).then(function (response) {
            if (response.data != "") {
                $('#TFRApprovalModal').modal('show');
                $scope.gridTFRApprovalOptions.data = response.data;
            } else {
                toastr.warning("No Data Found!");
            }
        }, function () {
            toastr.warning("Error Occurred");
        });
    }

    //$scope.GetSRCIngrList = function (TFRApprovalMstID) {
    //    $http({
    //        method: "POST",
    //        url: MyApp.rootPath + "TFRApproval/GetSRCIngrList",
    //        data: { TFRApprovalMstID: TFRApprovalMstID }
    //    }).then(function (response) {
    //        if (response.data != "") {
    //            //$('#TFRApprovalModal').modal('show');
    //            $scope.gridSrcIngredientsOptions.data = response.data;
    //        } else {
    //            toastr.warning("No Data Found!");
    //        }
    //    }, function () {
    //        toastr.warning("Error Occurred");
    //    });
    //}

    var columnSrcIngredientsList = [
        // { name: 'TFRApprovalDtlID', displayName: "TFRApprovalDtlID", visible:false },
        { name: 'IngrdientName', displayName: "Ingrdient Name", width: "20" },
        { name: 'CountryCode', displayName: "CountryCode", visible: false, width: "30" },
        { name: 'CountryName', displayName: "Country of Origin", width: "20" },
        { name: 'ManufacturerName', displayName: "Manufacturer Name", width: "20" },
        { name: 'SupplierName', displayName: "Supplier Name", width: "20" },
        { name: 'LocalAgentName', displayName: "Local Agent ", width: "20" },
        { name: 'Price', displayName: "Price", width: "10" },
        { name: 'MOQ', displayName: "MOQ", width: "10" },

        {
            name: 'Action ', enableFiltering: false, enableSorting: false, width: "10",
            cellTemplate: '<button style="width:100;" class="btn btn-success" ng-click="grid.appScope.editGridSrcIngredientsOptions(row)">Edit</button>'
        },
        {
            name: 'Action', enableFiltering: false, enableSorting: false, width: "10",
            cellTemplate: '<button style="width:100;" class="btn btn-danger" ng-click="grid.appScope.deleteGridSrcIngredientsOptions(row)">Delete</button>'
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

    $scope.addItemGridSrcIngredientsOptions = function () {
        //alert("good");
        //$scope.gridReferenceProductOptions.data.push({ ProductName: "" });
        $scope.gridSrcIngredientsOptions.data.push({
            IngrdientName: $scope.IngrdientNameModal,
            ManufacturerName: $scope.ManufacturerNameModal,
            CountryCode: $scope.frmTFRApproval.CountryModal.CountryCode,
            CountryName: $scope.frmTFRApproval.CountryModal.CountryName,
            SupplierName: $scope.SupplierNameModal,
            LocalAgentName: $scope.LocalAgentNameModal,
            Price: $scope.PriceModal,
            MOQ: $scope.MOQModal
        });
        $scope.IngrdientNameModal = "";
        $scope.CountryNameModal = "";
        $scope.frmTFRApproval.ManufacturerNameModal = undefined;
        $scope.SupplierNameModal = "";
        $scope.LocalAgentNameModal = "";
        $scope.PriceModal = "";
        $scope.MOQModal = "";
        //$scope.frmReferenceProduct.referenceCompanyModal = undefined;
        $('#SrcIngredientsModal').modal('hide');
    };

    $scope.editGridSrcIngredientsOptions = function (row) {
        $('#SrcIngredientsModal').modal('show');
        $scope.IngrdientNameModal = row.entity.IngrdientNameModal;
        $scope.ManufacturerNameModal = row.entity.ManufacturerNameModal;
        $scope.frmTFRApproval.CountryModal = row.entity;
        $scope.SupplierNameModal = row.entity.SupplierNameModal;
        $scope.LocalAgentNameModal = row.entity.LocalAgentNameModal;
        $scope.referencePresentationModal = row.entity.Presentation;
        $scope.PriceModal = row.entity.PriceModal;
        $scope.MOQ = row.entity.MOQ;
        var index = $scope.gridSrcIngredientsOptions.data.indexOf(row.entity);
        $scope.gridSrcIngredientsOptions.data.splice(index, 1);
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
        var index = $scope.gridSrcIngredientsOptions.data.indexOf(row.entity);
        $scope.gridSrcIngredientsOptions.data.splice(index, 1);
    };

    var columnAllProposalList = [
        { name: 'Department', displayName: "Department", width: "80" },
        { name: 'ProposalNo', displayName: "Proposal No", width: "100" },
        { name: 'ProposalID', displayName: "ProposalID", visible: false },
        { name: 'GenericStrength', displayName: "Generic & Strength", width: "450" },
        { name: 'DosageName', displayName: "Dosage Form", width: "350" }

    ];

    $scope.gridAllProposalOptions = {
        enableFiltering: true,
        enableSorting: true,
        enableColumnResizing: true,
        columnDefs: columnAllProposalList,
        rowTemplate: rowTemplate()
    };

    function rowTemplate() {
        return '<div  ng-dblclick="grid.appScope.rowDblClickComp(row)" >' +
            '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    }
    $scope.rowDblClickComp = function (row) {
        $scope.uiCode = row.entity.ProposalNo;
        $scope.GenericStrength = row.entity.GenericStrength;
        $scope.DosageName = row.entity.DosageName;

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
        $('#AllProposalModal').modal('hide');
    };

    var columnTFRApprovalList = [
        { name: 'TfrMstID', displayName: "TfrMstID", visible: false },
        { name: 'Department', displayName: "Department", width: "80" },
        { name: 'ProposalNo', displayName: "Proposal No", visible: true, width: "120" },
        { name: 'GenericStrength', displayName: "Generic & Strength", visible: true, width: "230" },
        { name: 'DosageName', displayName: "Dosage Form", width: "130" },
        //{ name: 'TFRApprovalDate', displayName: "Entry Date", cellFilter: "FullDateTime", width: "10" },
        { name: 'TherapeuticName', displayName: "Therapeutic Class", width: "200" },
        //{ name: 'CapabilityOfPlant', displayName: "Capability Of Plant", visible: true, width: "10%" },
        //{ name: 'CommentsOfTSD', displayName: "Comments Of TSD", visible: true, width: "10%" },
        //{ name: 'PreparedBy', displayName: "Prepared By", visible: true, width: "10%" },
        //{ name: 'PreparedDate', displayName: "Prepared Date", cellFilter: "FullDateTime", visible: true, width: "10%" },
        { name: 'Remarks', displayName: "Remarks", visible: false },
        { name: 'ApprovedStatus', displayName: "Approved Status", width: "200" },
        //{ name: 'ApprovedBy', displayName: "Approved By", visible: false },
        { name: 'ApprovedDate', displayName: "Approved Date", cellFilter: "FullDateTime", width: "200" }
        //{ name: 'Status', displayName: "Supplier Name", width: "10%" }
    ];

    $scope.gridTFRApprovalOptions = {
        enableFiltering: true,
        enableSorting: true,
        enableColumnResizing: true,
        paginationPageSizes: [8, 16, 24],
        paginationPageSize: 8,
        columnDefs: columnTFRApprovalList,
        rowTemplate: rowTFRApprovalTemplate()
    };

    function rowTFRApprovalTemplate() {
        return '<div  ng-dblclick="grid.appScope.rowDblClickTFRApproval(row)" >' +
            '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    }
    $scope.rowDblClickTFRApproval = function (row) {
        $scope.Reset();
        $scope.uiID = row.entity.TfrMstID;
        $scope.uiCode = row.entity.ProposalNo;
        $scope.GenericStrength = row.entity.GenericStrength;
        $scope.DosageForm = row.entity.DosageName;
        $scope.TherapeuticClass = row.entity.TherapeuticName;
        if (row.entity.ApprovedStatus != undefined) {
            $scope.ApprovalStatus = row.entity.ApprovedStatus;
            $scope.Comments = row.entity.Remarks;
            $scope.ApprovalDate = $filter('FullDateTime')(row.entity.ApprovedDate);
        }

        //$scope.Status = row.entity.Status;

        //$scope.GetSRCIngrList(row.entity.TFRApprovalMstID);
        //$scope.isDisabled = true;
        //$scope.btnSaveValue = "Update";
        $('#TFRApprovalModal').modal('hide');
    };

    $scope.SaveData = function () {
        //alert($scope.EndDate);

        $scope.TFRApprovalDb = {};
        $scope.TFRApprovalDb.TfrMstID = $scope.uiID;
        $scope.TFRApprovalDb.ProposalNo = $scope.uiCode;
        $scope.TFRApprovalDb.ApprovedStatus = $scope.ApprovalStatus;
        $scope.TFRApprovalDb.Remarks = $scope.Comments;
        // $scope.TFRApprovalDb.TFRApprovalDate = $scope.TFRApprovalDate;
        //$scope.TFRApprovalDb.CapabilityOfPlant = $scope.CapabilityOfPlant;
        //$scope.TFRApprovalDb.CommentsOfTSD = $scope.CommentsOfTSD;
        // $scope.TFRApprovalDb.PreparedBy = $scope.PreparedBy;
        //$scope.TFRApprovalDb.PreparedDate = $scope.PreparedDate;
        //$scope.TFRApprovalDb.Status = $scope.Status;

        // var TFRApprovalDtlDb = $scope.gridSrcIngredientsOptions.data;
        $http({
            method: "post",
            url: MyApp.rootPath + "TFRApproval/InsertOrUpdateTFRApprovalMST",
            data: { TFRApprovalMstDb: $scope.TFRApprovalDb, formName: $scope.FormTitle, deptName: $scope.MenuName }
        }).then(function (response) {
            if (response.data.Status === "Yes") {
                OperationMsg(response.data.Mode);
                //$scope.uiCode = response.data.Code;
                //$scope.uiID = response.data.ID;
                //$scope.btnSaveValue = "Update";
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

        $scope.ApprovalDate = $.datepicker.formatDate('dd/mm/yy', new Date());
        $scope.TherapeuticClass = "";

        $scope.Comments = "";
        //$scope.PreparedBy = "";
        // $scope.PreparedDate = $.datepicker.formatDate('dd/mm/yy', new Date());
        $scope.ApprovalStatus = "";
        // $scope.gridSrcIngredientsOptions.data = [];
    };
});