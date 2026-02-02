app.controller("myCtrl", function ($scope, $http) {
    $scope.EventPerm(36);
    $scope.btnSaveValue = "Save";
    $scope.Status = $scope.ActiveSts;

    $scope.GetProposalTypeInfoList = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "ProposalTypeInfo/GetProposalTypeInfoList"
        }).then(function (response) {
            if (response.data.length > 0) {
                $('#ProposalTypeModal').modal('toggle');
                $scope.gridProposalTypeOptions.data = response.data;
            } else {
                toastr.warning("No Data Found!");
            }
        }, function () {
            toastr.warning("No Data Found!");
        });
    };

    var columnProposalTypeList = [
        { name: 'ProposalTypeID', displayName: "ID", visible: false },
        { name: 'ProposalTypeCode', displayName: "Proposal Type Code", width: 190 },
        { name: 'ProposalTypeName', displayName: "Proposal Type Name", width: 500 },
        { name: 'ProposalTypeDetails', visible: false },
        { name: 'Status', displayName: "Status", width: 180 }
    ];

    $scope.gridProposalTypeOptions = {
        enableFiltering: true,
        enableSorting: true,
        // enableHorizontalScrollbar: true,
        //enableVerticalScrollbar: true,
        enableColumnResizing: true,
        paginationPageSizes: [8, 16, 24],
        paginationPageSize: 8,
        columnDefs: columnProposalTypeList,
        rowTemplate: rowTemplate(),
        onRegisterApi: function (gridApi) {
            $scope.gridProposalTypeOptions = gridApi;
        }
    };

    function rowTemplate() {
        return '<div ng-dblclick="grid.appScope.rowDblClickComp(row)" >' +
            '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    }

    $scope.rowDblClickComp = function (row) {
        $scope.Reset();
        $scope.uiID = row.entity.ProposalTypeID;
        $scope.uiCode = row.entity.ProposalTypeCode;
        $scope.ProposalTypeName = row.entity.ProposalTypeName;
        $scope.ProposalTypeDetails = row.entity.ProposalTypeDetails;
        $scope.Status = row.entity.Status;
        $scope.btnSaveValue = "Update";
        $('#ProposalTypeModal').modal('hide');
    };

    $scope.SaveData = function () {
        $scope.SaveDb = {};
        $scope.SaveDb.ProposalTypeID = $scope.uiID;
        $scope.SaveDb.ProposalTypeCode = $scope.uiCode;
        $scope.SaveDb.ProposalTypeName = $scope.ProposalTypeName;
        $scope.SaveDb.ProposalTypeDetails = $scope.ProposalTypeDetails;
        $scope.SaveDb.Status = $scope.Status;

        if ($scope.uiCode === '' || typeof $scope.uiCode === 'undefined') {
            $http({
                method: "post",
                url: MyApp.rootPath + "ProposalTypeInfo/InsertProposalType",
                datatype: "json",
                data: JSON.stringify($scope.SaveDb)
            }).then(function (response) {
                if (response.data.Status == "Yes") {
                    OperationMsg(response.data.Mode);
                    $scope.uiCode = response.data.Code;
                    $scope.uiID = response.data.ID;
                } else {
                    toastr.error("Failed!");
                }
            });
        } else {
            $http({
                method: "post",
                url: MyApp.rootPath + "ProposalTypeInfo/UpdateProposalType",
                datatype: "json",
                data: JSON.stringify($scope.SaveDb)
            }).then(function (response) {
                if (response.data.Status === "Yes") {
                    OperationMsg(response.data.Mode);
                    $scope.uiCode = response.data.Code;
                    $scope.uiID = response.data.ID;
                } else {
                    toastr.error("Failed!");
                }
            });
        }
    };

    $scope.Reset = function () {
        $scope.uiCode = "";
        $scope.uiID = "";
        $scope.ProposalTypeName = "";
        $scope.ProposalTypeDetails = "";
        $scope.Status = $scope.ActiveSts;
        $scope.btnSaveValue = "Save";
    };
});