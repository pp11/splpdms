app.controller("myCtrl", function ($scope, $http, $filter) {
    $scope.EventPerm(11);
    $scope.btnSaveValue = "Save";
    $scope.isDisable = false;

    var index = null;

    //*****************************Showing Project Data after Double Click*******************************//

    $scope.GetProjectList = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "FDInform/GetProjectList"
        }).then(function (response) {
            if (response.data !== "" && response.data.length > 0) {
                $('#ProjectListModal').modal('show');
                $scope.gridProposalListOptions.data = response.data;
            } else {
                toastr.warning("No Data Found!");
            }
        }, function () {
            toastr.warning("Error Occurred");
        });
    };

    var columnProjectList = [
        { name: 'ProjectNo', displayName: "Project No", width: "180" },
        { name: 'GenericStrength', displayName: "Generic Strength", width: "350" },
        { name: 'DosageName', displayName: "Dosage Form", width: "200" },
        { name: 'ProposedBy', displayName: "ProposedBy", visible: false },
        { name: 'ProposalDate', displayName: "Proposal Date", cellFilter: "FullDateTime", width: "140" }
    ];

    $scope.gridProposalListOptions = {
        enableFiltering: true,
        enableSorting: true,
        //enableHorizontalScrollbar: true,
        //enableVerticalScrollbar: true,
        paginationPageSizes: [8, 16, 24],
        paginationPageSize: 8,
        enableColumnResizing: true,
        columnDefs: columnProjectList,
        rowTemplate: rowTemplate()
    };

    function rowTemplate() {
        return '<div ng-class="{ \'grey\':row.entity.ApprovedStatus!=undefiened }" ng-dblclick="grid.appScope.rowDblClickComp(row)" >' +
            '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    }
    $scope.rowDblClickComp = function (row) {
        $scope.Reset();
        $scope.ProjectNo = row.entity.ProjectNo;
        $scope.GenericStrength = row.entity.GenericStrength;
        $scope.DosageForm = row.entity.DosageName;

        $('#ProjectListModal').modal('hide');
    };

    //*****************************Showing data From Search Button Click*******************************//

    $scope.GetPDInformList = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "FDInform/GetPDInformList"
        }).then(function (response) {
            if (response.data !== "" && response.data.length > 0) {
                $('#FDInformModal').modal('show');
                $scope.gridFDInformListOptions.data = response.data;
            } else {
                toastr.warning("No Data Found!");
            }
        }, function () {
            toastr.warning("Error Occurred");
        });
    };

    var columnFDList = [
        { name: 'ProjectNo', displayName: "Project No", width: "180" },
        { name: 'InformProjectItemMstID', visible: false },
        { name: 'GenericStrength', displayName: "Generic Strength", width: "350" },
        { name: 'DosageName', displayName: "Dosage Form", width: "200" },
        { name: 'Remarks', displayName: "Remarks", visible: false },
        // { name: 'RequisitionNo', displayName: "RequisitionNo", visible: false },
        { name: 'ProposalDate', displayName: "Proposal Date", cellFilter: "FullDateTime", width: "140" }
    ];

    $scope.gridFDInformListOptions = {
        enableFiltering: true,
        enableSorting: true,
        //enableHorizontalScrollbar: true,
        //enableVerticalScrollbar: true,
        paginationPageSizes: [8, 16, 24],
        paginationPageSize: 8,
        enableColumnResizing: true,
        columnDefs: columnFDList,
        rowTemplate: rowTemplateSearch()
    };

    function rowTemplateSearch() {
        return '<div ng-class="{ \'grey\':row.entity.ApprovedStatus!=undefiened }" ng-dblclick="grid.appScope.rowDblClickCompSearch(row)" >' +
            '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    }
    $scope.rowDblClickCompSearch = function (row) {
        $scope.Reset();

        $scope.uiID = row.entity.InformProjectItemMstID;
        $scope.ProjectNo = row.entity.ProjectNo;
        $http({
            method: "POST",
            url: MyApp.rootPath + "FDInform/IsRequisitionExist",
            data: { ProjectNo: $scope.ProjectNo }
        }).then(function (response) {
            if (response.data.length > 0) {
                $scope.isDisable = true;
                $scope.btnSaveValue = "Save";
            } else {
                $scope.isDisable = false;
                $scope.btnSaveValue = "Update";
            }
            $scope.uiID = row.entity.InformProjectItemMstID;
        }, function () {
            toastr.warning("Error Occurred");
        });
        $scope.GenericStrength = row.entity.GenericStrength;
        $scope.DosageForm = row.entity.DosageName;
        $scope.Remarks = row.entity.Remarks;

        $scope.GetPDDetailsList();

        //if (row.entity.RequisitionNo === "" || row.entity.RequisitionNo === undefined || row.entity.RequisitionNo === null) {
        //    $scope.isDisable = false;
        //    $scope.btnSaveValue = "Update";
        //} else {
        //    $scope.isDisable = true;
        //    $scope.btnSaveValue = "Save";
        //}
        $('#FDInformModal').modal('hide');
    };

    $scope.GetPDDetailsList = function () {
        $scope.gridApiInfoOptions.data = [];
        $http({
            method: "POST",
            url: MyApp.rootPath + "FDInform/GetPDDetailsList",
            data: { mstId: $scope.uiID }
        }).then(function (response) {
            if (response.data !== "" && response.data.length > 0) {
                $scope.gridApiInfoOptions.data = response.data;
            } else {
                toastr.warning("No Data Found!");
            }
        }, function () {
            toastr.warning("Error Occurred");
        });
    };

    //*****************************ActiveItemTypeList*******************************//
    $http({
        method: "GET",
        url: MyApp.rootPath + "ItemType/GetItemTypeListForApiEx"
    }).then(function (response) {
        $scope.ItemType = response.data;
    }, function () {
        toastr.warning("Error Occurred!");
    });

    var apiInfoColumnList = [
        { name: 'InformProItemDtlID', visible: false },
        { name: 'InformProjectItemMstID', visible: false },
        { name: 'ItemTypeCode', visible: false },
        { name: 'ItemTypeName', displayName: "Type", width: "150" },
        { name: 'ItemName', displayName: "Item Name", width: "350" },
        { name: 'Availablity', displayName: "Availablity", width: "100" },
        { name: 'Comments', displayName: "Comments", width: "300" },
        { name: 'Edit Action ', displayName: "Action", enableFiltering: false, width: "100", cellTemplate: '<div style="text-align:center;position: relative;width:100%;padding:2px 2px 2px 5px;"><button class="btn btn-success btn-sm" ng-click="grid.appScope.editItemGrid(row)"><i class="fa fa-edit"></i>&nbspEdit</button></div>' },
        {
            name: 'Delete Action', displayName: "Action", enableFiltering: false, width: "100",
            cellTemplate: '<div style="text-align:center;position: relative;width:100%;padding:2px 2px 2px 5px;"><button class="btn btn-danger btn-sm" ng-click="grid.appScope.deleteItemGrid(row)"><i class="fa fa-remove"></i>&nbspDelete</button></div>'
        }
    ];

    $scope.gridApiInfoOptions = {
        enableFiltering: true,
        enableSorting: true,
        //enableHorizontalScrollbar: true,
        //enableVerticalScrollbar: true,
        enableColumnResizing: true,
        paginationPageSizes: [8, 16, 24],
        paginationPageSize: 8,
        columnDefs: apiInfoColumnList
    };

    $scope.editItemGrid = function (row) {
        $('#ApiInfoModal').modal('show');

        $scope.frmApiInfo.ItemType = row.entity;
        $scope.ItemNameModal = row.entity.ItemName;
        $scope.AvailabilityModal = row.entity.Availablity;
        $scope.CommentsModal = row.entity.Comments;

        index = $scope.gridApiInfoOptions.data.indexOf(row.entity);
    };

    $scope.deleteItemGrid = function (row) {
        index = $scope.gridApiInfoOptions.data.indexOf(row.entity);
        $scope.gridApiInfoOptions.data.splice(index, 1);
    };

    $scope.addRowToItemGrid = function () {
        if (index != null) {
            $scope.gridApiInfoOptions.data.splice(index, 1);
        }
        $scope.gridApiInfoOptions.data.push({
            InformProItemDtlID: "",
            InformProjectItemMstID: "",
            ItemTypeCode: $scope.frmApiInfo.ItemType.ItemTypeCode,
            ItemTypeName: $scope.frmApiInfo.ItemType.ItemTypeName,
            ItemName: $scope.ItemNameModal,
            Availablity: $scope.AvailabilityModal,
            Comments: $scope.CommentsModal
        });

        $scope.frmApiInfo.ItemType = undefined;
        $scope.ItemNameModal = "";
        $scope.AvailabilityModal = "Yes";
        $scope.CommentsModal = "";

        index = null;
        $('#ApiInfoModal').modal('hide');
    };

    $scope.SetItemInfo = function () {
        $scope.ItemNameModal = "";
        $scope.AvailabilityModal = "Yes";
        $scope.CommentsModal = "";
    }
    $scope.Reset = function () {
        $scope.uiID = "";
        $scope.ProjectNo = "";
        $scope.DosageForm = "";
        $scope.GenericStrength = "";
        $scope.Remarks = "";
        $scope.btnSaveValue = "Save";
        $scope.isDisable = false;
        $scope.gridApiInfoOptions.data = [];
    }

    //******** Save Data***********************

    $scope.SaveData = function () {
        //alert($scope.EndDate);

        $scope.FDInformProjectItemMst = {};
        $scope.FDInformProjectItemMst.InformProjectItemMstID = $scope.uiID;
        $scope.FDInformProjectItemMst.ProjectNo = $scope.ProjectNo;
        $scope.FDInformProjectItemMst.Remarks = $scope.Remarks;

        var fdInformProjectItemDtl = $scope.gridApiInfoOptions.data;

        if (fdInformProjectItemDtl.length > 0) {
            for (var i = fdInformProjectItemDtl.length - 1; i >= 0; i--) {
                if ((fdInformProjectItemDtl[i].ItemTypeCode === "" || fdInformProjectItemDtl[i].ItemTypeCode == undefined)
                    && (fdInformProjectItemDtl[i].ItemName === "" || fdInformProjectItemDtl[i].ItemName == undefined)) {
                    //isValid = false;
                    toastr.warning("Enter your value according to the field!");
                    return false;
                }
            }
        } else {
            toastr.warning("Enter your value according to the field!");
            return false;
        }
        $http({
            method: "post",
            url: MyApp.rootPath + "FDInform/SaveFDInform",
            datatype: "json",
            //data: { proposalMst: $scope.SaveDb, proposalMarketBdDtl: existingProductData, proposalReferenceDtl: referenceProductData }
            data: { mst: $scope.FDInformProjectItemMst, dtls: fdInformProjectItemDtl, formName: $scope.FormTitle, deptName: $scope.MenuName }
        }).then(function (response) {
            if (response.data.Status === "Yes") {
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
});