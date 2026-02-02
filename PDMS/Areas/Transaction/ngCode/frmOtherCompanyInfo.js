app.controller("myCtrl", function ($scope, $http) {

    $scope.EventPerm(10);
    $scope.btnSaveValue = "Save";
    $scope.CompanyStatus = $scope.ActiveSts;

    $scope.GetCompanyList = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "OtherCompany/GetCompanyList"
        }).then(function (response) {
            if (response.data.length > 0) {
                $('#companyInfoModal').modal('toggle');
                $scope.gridCompanyInfoOptions.data = response.data;
            }
            else {
                toastr.warning("No Data Found!");
            }
        }, function () {
            toastr.warning("Error Occurred");
        });
    };

    var columnCompanyList = [
        { name: 'CompanyID', displayName: "ID", visible: false },
        { name: 'CompanyCode', displayName: "Company Code", width: 120 },
        { name: 'CompanyName', displayName: "Company Name", width: 280 },
        { name: 'Address', displayName: "Address", width: 280 },
        { name: 'CompType', displayName: "Type", width: 80 },
        { name: 'Status', displayName: "Status", width: 80 }
    ];

    $scope.gridCompanyInfoOptions = {
        enableFiltering: true,
        //enableHorizontalScrollbar: true,
        //enableVerticalScrollbar: true,
        enableSorting: true,
        paginationPageSizes: [8, 16, 24],
        paginationPageSize: 8,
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
        $scope.CompType = row.entity.CompType;
        $scope.btnSaveValue = "Update";
        $('#companyInfoModal').modal('hide');
    };

    $scope.SaveData = function () {
        $scope.SaveDb = {};
        $scope.SaveDb.CompanyName = $scope.CompanyName;
        $scope.SaveDb.CompanyCode = $scope.CompanyCode;
        $scope.SaveDb.Address = $scope.CompanyAddress;
        $scope.SaveDb.Status = $scope.CompanyStatus;
        $scope.SaveDb.CompType = $scope.CompType;
        $scope.SaveDb.CompanyID = $scope.CompanyID;

        if ($scope.CompanyID == '' || typeof $scope.CompanyID == 'undefined') {
            $http({
                method: "post",
                url: MyApp.rootPath + "OtherCompany/InsertCompanyInfo",
                datatype: "json",
                data: JSON.stringify($scope.SaveDb)
            }).then(function (response) {
                if (response.data.Status == "Yes") {
                    OperationMsg(response.data.Mode);
                    if (response.data.Mode != "Unique") {
                        $scope.CompanyID = response.data.ID;
                        $scope.CompanyCode = response.data.Code;
                        $scope.btnSaveValue = "Update";
                    }
                } else {
                    toastr.error("Failed!");
                }
            });
        } else {
            $http({
                method: "post",
                url: MyApp.rootPath + "OtherCompany/UpdateCompanyInfo",
                datatype: "json",
                data: JSON.stringify($scope.SaveDb)
            }).then(function (response) {
                if (response.data.Status == "Yes") {
                    OperationMsg(response.data.Mode);
                    if (response.data.Mode != "Unique") {
                        $scope.CompanyID = response.data.ID;
                        $scope.CompanyCode = response.data.Code;
                        $scope.btnSaveValue = "Update";
                    }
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
        $scope.CompanyStatus = $scope.ActiveSts;
        $scope.CompanyID = "";
        $scope.CompType = "";
        $scope.btnSaveValue = "Save";
    };
});