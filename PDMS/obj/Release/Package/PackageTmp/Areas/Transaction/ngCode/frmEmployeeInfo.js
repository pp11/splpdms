app.controller("employeeInfoCtrl", function ($scope, $http) {
    $scope.EventPerm(37);
    $scope.btnSaveValue = "Save";
    $scope.uiSelectDisable = false;
    $scope.EmployeeStatus = $scope.ActiveSts;

    $http({
        method: "GET",
        url: MyApp.rootPath + "DepartmentInfo/GetActiveDepartmentInfoList"
    }).then(function (response) {
        $scope.Departments = response.data;
    }, function (response) {
        toastr.warning("Error Occurred!");
    });

    $http({
        method: "GET",
        url: MyApp.rootPath + "DesignationInfo/GetActiveDesignationInfoList"
    }).then(function (response) {
        if (response.data !== "") {
            $scope.Designations = response.data;
        } else {
            toastr.warning("No Data Found!");
        }
        }, function (response) {
        toastr.warning("Error Occurred!");
    });

    $http({
        method: "GET",
        url: MyApp.rootPath + "EmployeeInfo/GetActiveEmployeeInfoList"
    }).then(function (response) {
        if (response.data !== "") {     
            $scope.EmpList = response.data;
        } else {
            toastr.warning("No Data Found!");
        }
        }, function (response) {
        toastr.warning("Error Occurred!");
    });

    $scope.GetEmployeeList = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "EmployeeInfo/GetEmployeeInfoList"
        }).then(function (response) {
            if (response.data.length > 0) {
                $('#EmployeeInfoModal').modal('toggle');
                $scope.gridEmployeeInfoOptions.data = response.data;
            } else {
                toastr.warning("No Data Found!");
            }
            }, function (response) {
            toastr.warning("Error Occurred!");
        });
    };

    var columnEmployeeList = [
        { name: 'EmployeeID', displayName: "ID", visible: false },
        { name: 'EmployeeCode', displayName: "Employee Code", width: 150 },
        { name: 'EmployeeName', displayName: "Employee Name", width: 300 },
        { name: 'DesignationName', displayName: " Designation", width: 190 },

        { name: 'Email', displayName: "Email", visible: false },
        { name: 'PhoneNo', displayName: "Phone No", visible: false },
        { name: 'LM_Code', displayName: " LM_Code", visible: false },

        { name: 'DesignationCode', displayName: " DesignationCode", visible: false },
        { name: 'DepartmentCode', displayName: "DepartmentCode", visible: false },
        { name: 'DepartmentName', displayName: "Department", width: 140 },
        { name: 'Status', displayName: "Status", width: 100 }
    ];

    $scope.gridEmployeeInfoOptions = {
        enableFiltering: true,
        enableSorting: true,
        enableColumnResizing: true,
        paginationPageSizes: [8, 16, 24],
        paginationPageSize: 8,
        columnDefs: columnEmployeeList,
        rowTemplate: rowTemplate(),
        onRegisterApi: function (gridApi) {
            $scope.gridEmployeeOptions = gridApi;
        }
    };

    function rowTemplate() {
        return '<div ng-dblclick="grid.appScope.rowDblClickComp(row)" >' +
            '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    }

    $scope.rowDblClickComp = function (row) {
        $scope.Reset();
        $scope.EmployeeName = row.entity.EmployeeName;
        $scope.Email = row.entity.Email;
        $scope.PhoneNo = row.entity.PhoneNo;
        $scope.EmployeeCode = row.entity.EmployeeCode;
        $scope.EmployeeStatus = row.entity.Status;
        $scope.EmployeeID = row.entity.EmployeeID;
        $scope.frmEmployeeInfo.LineManager = row.entity.LM_Code;
        $scope.frmEmployeeInfo.EmployeeDesignation = row.entity.DesignationCode;
        $scope.frmEmployeeInfo.EmployeeDepartment = row.entity.DepartmentCode;
        $http({
            method: "POST",
            url: MyApp.rootPath + "EmployeeInfo/IsLogInInfoExist",
            data: { employeeId: row.entity.EmployeeID }
        }).then(function (response) {
            if (response.data.length > 0) {
                $scope.uiSelectDisable = true;
            } else {
                $scope.uiSelectDisable = false;
            }
        }, function () {
            toastr.warning("Error Occurred!");
        });
        $scope.btnSaveValue = "Update";
        $('#EmployeeInfoModal').modal('hide');
    };

    $scope.SaveData = function () {
        $scope.SaveDb = {};
        $scope.SaveDb.EmployeeName = $scope.EmployeeName;
        $scope.SaveDb.Email = $scope.Email;
        $scope.SaveDb.PhoneNo = $scope.PhoneNo;
        $scope.SaveDb.EmployeeCode = $scope.EmployeeCode;
        $scope.SaveDb.Status = $scope.EmployeeStatus;
        $scope.SaveDb.EmployeeID = $scope.EmployeeID;
        $scope.SaveDb.DesignationCode = $scope.frmEmployeeInfo.EmployeeDesignation;
        $scope.SaveDb.DepartmentCode = $scope.frmEmployeeInfo.EmployeeDepartment;
        $scope.SaveDb.LM_Code = $scope.frmEmployeeInfo.LineManager;

        if ($scope.EmployeeID === '' || typeof $scope.EmployeeID === 'undefined') {
            $http({
                method: "post",
                url: MyApp.rootPath + "EmployeeInfo/InsertEmployeeInfo",
                datatype: "json",
                data: JSON.stringify($scope.SaveDb)
            }).then(function (response) {
                if (response.data.Status === "Yes") {
                    OperationMsg(response.data.Mode);
                    if (response.data.Mode !== "Unique") {
                        $scope.EmployeeCode = response.data.Code;
                        $scope.EmployeeID = response.data.ID;
                        $scope.btnSaveValue = "Update";
                    }
                } else {
                    toastr.error("Failed!");
                }
            });
        } else {
            $http({
                method: "post",
                url: MyApp.rootPath + "EmployeeInfo/UpdateEmployeeInfo",
                datatype: "json",
                data: JSON.stringify($scope.SaveDb)
            }).then(function (response) {
                if (response.data.Status === "Yes") {
                    OperationMsg(response.data.Mode);
                    if (response.data.Mode !== "Unique") {
                        $scope.EmployeeCode = response.data.Code;
                        $scope.EmployeeID = response.data.ID;
                        $scope.btnSaveValue = "Update";
                    }
                } else {
                    toastr.error("Failed!");
                }
            });
        }
    };

    $scope.Reset = function () {
        $scope.EmployeeName = "";
        $scope.EmployeeCode = "";
        $scope.EmployeeStatus = $scope.ActiveSts;
        $scope.EmployeeID = "";
        $scope.Email = "";
        $scope.PhoneNo = "";
        $scope.frmEmployeeInfo.EmployeeDesignation = undefined;
        $scope.frmEmployeeInfo.EmployeeDepartment = undefined;
        $scope.frmEmployeeInfo.LineManager = undefined;
        $scope.btnSaveValue = "Save";
        $scope.uiSelectDisable = false;
    };
});