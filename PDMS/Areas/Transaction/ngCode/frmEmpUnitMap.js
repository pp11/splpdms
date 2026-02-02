app.controller("myCtrl", function ($scope, $http) {
    $scope.EventPerm(43);
    $scope.btnSaveValue = "Save";

    $scope.GetEmployeeList = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "EmployeeInfo/GetActiveEmployeeInfoList"
        }).then(function (response) {
            if (response.data.length > 0) {
                $scope.Employees = response.data;
            } else {
                toastr.warning("No Data Found!");
            }
        }, function () {
            toastr.warning("Error Occurred!");
        });
    };

    $scope.GetEmployeeList();

    $scope.GetCompanyList = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "CompanyInfo/GetActiveCompanyInfoList"
        }).then(function (response) {
            $scope.compListCombo = response.data;
        }, function () {
            alert("Error Loading Category");
        });
    };

    $scope.GetCompanyList();

    $scope.GetUnitByCompany = function () {
        $http({
            method: "POST",
            url: MyApp.rootPath + "CompUnitInfo/GetUnitByCompany",
            data: { CompCode: $scope.CompanyCode }
        }).then(function (response) {
            $scope.unitListCombo = response.data;
        }, function () {
            alert("Error Loading Category");
        });
    };

    $scope.GetCompanyList();

    $scope.Reset = function () {
        $scope.frmEmpUnitMap.Emp_ID = "";
        $scope.CompanyCode = "";
        $scope.CompUnitCode = "";
    }

    var columnMapList = [
        { name: 'ID', displayName: "MapID", visible: false },
        { name: 'EmployeeID', displayName: "EmpID", visible: false },
        { name: 'EmployeeName', displayName: "Employee Name" },
        { name: 'CompanyCode', displayName: "Company Code", visible: false },
        { name: 'CompanyName', displayName: "Company Name" },
        { name: 'CompUnitCode', displayName: "Country Name", visible: false },
        { name: 'CompUnitName', displayName: "Unit Name" },
        { name: 'btnDelete', enableFiltering: false, enableSorting: false, displayName: "Action", cellTemplate: '<button type="button" ng-click="grid.appScope.DeleteMapping(row.entity)">Delete</button>' }
    ];

    $scope.gridEmpMapOptions = {
        enableFiltering: true,
        enableSorting: true,
        // enableHorizontalScrollbar: true,
        // enableVerticalScrollbar: true,
        paginationPageSizes: [8, 16, 24],
        paginationPageSize: 8,
        columnDefs: columnMapList
        //rowTemplate: rowTemplate(),
    };

    $scope.SaveData = function () {
        $scope.SaveDB = {};

        $scope.SaveDB.EmpID = $scope.frmEmpUnitMap.Emp_ID;
        $scope.SaveDB.CompanyCode = $scope.CompanyCode;
        $scope.SaveDB.UnitCode = $scope.CompUnitCode;

        if ($scope.ID !== '') {
            $http({
                method: "post",
                url: MyApp.rootPath + "EmpUnitMapping/InsertEmpUnitMapping",
                datatype: "json",
                data: { master: $scope.SaveDB }
            }).then(function (response) {
                $scope.GetMappingListByEmpID();
                OperationMsg(response.data.Mode);
            });
        }
    }

    $scope.DeleteMapping = function (row) {
        $scope.ID = row.ID;
        if ($scope.ID !== '') {
            $http({
                method: "post",
                url: MyApp.rootPath + "EmpUnitMapping/DeleteEmpUnitMapping",
                datatype: "json",
                data: { ID: row.ID }
            }).then(function (response) {
                $scope.GetMappingListByEmpID();
                OperationMsg(response.data.Mode);
            });
        }
    }

    $scope.GetMappingListByEmpID = function () {
        $scope.CompUnitCode = "";
        $http({
            method: "POST",
            url: MyApp.rootPath + "EmpUnitMapping/GetMappingListByEmpID",
            data: { ID: $scope.frmEmpUnitMap.Emp_ID }
        }).then(function (response) {
            $scope.gridEmpMapOptions.data = response.data;
        }, function () {
            alert("Error Loading Category");
        });
    }
});