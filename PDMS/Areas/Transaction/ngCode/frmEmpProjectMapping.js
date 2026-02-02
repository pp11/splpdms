app.controller("myCtrl", function ($scope, $http, $filter) {
    $scope.Status = $scope.ActiveSts;
    //$scope.frmEmpProjectMapping.$invalid = true;
    //$scope.$watch('frmEmpProjectMapping', function (a, b) {
    // $scope.frmEmpProjectMapping.$setValidity('custom', true, window);
    // });
    var index = null;
    $scope.AssignDate = $.datepicker.formatDate('dd/mm/yy', new Date());
    $scope.EventPerm(56);

    $scope.btnSaveValue = "Save";

    $scope.GetEmployeeList = function () {
        $http({
            method: "POST",
            url: MyApp.rootPath + "EmployeeInfo/GetEmployeeByDeptAndUnit",
            data: { unitCode: $scope.UnitCode }
        }).then(function (response) {
            if (response.data.length > 0) {
                $('#employeeMapping').modal('show');
                $scope.Employees = response.data?.filter(e => e.UnitCode == $scope.UnitCode);
            } else {
                toastr.warning("No Data Found!");
            }
        },
            function () {
                toastr.warning("Error Occurred!");
            });
    }

    $scope.GetProjectList = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "EmpProjectMapping/GetProjectList",
        }).then(function (response) {
            if (response.data.length > 0) {
                $('#ProjectListModal').modal('show');
                $scope.gridProjectListOptions.data = response.data;
                //$scope.frmEmpProjectMapping.$setValidity('custom', false, window);
            } else {
                toastr.warning("No Data Found!");
            }
        }, function () {
            toastr.warning("Error Occurred!");
        });
    }

    var columnProjectList = [
        { name: 'Department', displayName: "Department", width: "80" },
        { name: 'ProposalNo', displayName: "Proposal No", width: "150" },
        { name: 'ProposalDate', displayName: "Proposal Date", cellFilter: "FullDateTime", width: "150" },
        { name: 'ProjectNo', displayName: "Project No", width: "150" },
        { name: 'GenericStrength', displayName: "Generic & Strength", width: "280" },
        { name: 'DosageName', displayName: "Dosage Form", width: "120" },
        { name: 'CompanyCode', displayName: "Company Code", visible: false },
        { name: 'CompUnitCode', displayName: "Unit Code", visible: false },
        { name: 'CompanyName', displayName: "Company Name", visible: false },
        { name: 'CompUnitName', displayName: "Unit Name", visible: false }
    ];

    $scope.gridProjectListOptions = {
        enableFiltering: true,
        enableSorting: true,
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
        $scope.ProposalNo = row.entity.ProposalNo;
        $scope.TherapeuticName = row.entity.TherapeuticName;
        $scope.ProjectNo = row.entity.ProjectNo;
        $scope.GenericStrength = row.entity.GenericStrength;
        $scope.DosageForm = row.entity.DosageName;
        $scope.ProposalDate = $filter('FullDateTime')(row.entity.ProposalDate);

        $scope.CompanyCode = row.entity.CompanyCode;
        $scope.UnitCode = row.entity.CompUnitCode;
        $scope.CompanyName = row.entity.CompanyName;
        $scope.CompUnitName = row.entity.CompUnitName;
        $scope.EmpProjectMapDetails(row.entity.ProjectNo);
        $('#ProjectListModal').modal('hide');
    };

    var columnEmpMap = [
        { name: 'EmpProjectMappingID', visible: false },
        { name: 'ProjectNo', visible: false },
        { name: 'EmployeeID', displayName: "Employee ID", visible: false },
        { name: 'EmployeeCode', displayName: "Employee Code", width: "120" },
        { name: 'EmployeeName', displayName: "Employee Name", width: "350" },
        { name: 'DesignationName', displayName: "Designation", width: "200" },
        { name: 'DepartmentName', displayName: "Department", width: "200" },
        { name: 'AssignDate', displayName: "Assign Date", width: "120", visible: false },
        { name: 'CompanyCode', displayName: "CompanyCode", visible: false },
        { name: 'UnitCode', displayName: "CompUnitCode", visible: false },
        {
            name: 'EditAction ', displayName: "Action", enableFiltering: false, enableSorting: false, width: "90",
            cellTemplate: '<div style="text-align:center;position: relative;width:100%;padding:2px 2px 2px 6px;"><button  class="btn btn-success btn-sm" ng-click="grid.appScope.gridEmpEdit(row)"><i class="fa fa-edit"></i>&nbspEdit</button></div>'
        },
        {
            name: 'DeleteAction', displayName: "Action", enableFiltering: false, enableSorting: false, width: "90",
            cellTemplate: '<div style="text-align:center;position: relative;width:100%;padding:2px 2px 2px 6px;"><button  class="btn btn-danger btn-sm" ng-click="grid.appScope.gridEmpDelete(row)"><i class="fa fa-remove"></i>&nbspRemove</button></div>'
        }
    ];

    $scope.gridEmpEdit = function (row) {
        $('#employeeMapping').modal('show');
        $scope.frmEmpMap.Employee = row.entity;
        index = $scope.gridEmpProjectMapOptions.data.indexOf(row.entity);
    };

    $scope.gridEmpDelete = function (row) {
        index = $scope.gridEmpProjectMapOptions.data.indexOf(row.entity);
        $scope.gridEmpProjectMapOptions.data.splice(index, 1);

        if (row.entity.EmpProjectMappingID !== "") {
            $http({
                method: "POST",
                url: MyApp.rootPath + "EmpProjectMapping/DeleteEmployeeMap",
                datatype: "json",
                data: { empMapID: row.entity.EmpProjectMappingID, formName: $scope.FormTitle, projectNo: row.entity.ProjectNo, }
            }).then(function (response) {
                if (response.data.Status === "Yes") {
                    OperationMsg(response.data.Mode);
                    $scope.isDisabled = true;
                } else {
                    toastr.error("Failed!");
                }
            });
        }
    };

    $scope.gridEmpProjectMapOptions = {
        enableFiltering: true,
        enableSorting: true,
        editable: false,
        enableColumnResizing: true,
        columnDefs: columnEmpMap,
        rowTemplate: rowTemplate()
    };

    $scope.addItemEmpGrid = function () {
        if (index != null) {
            $scope.gridEmpProjectMapOptions.data.splice(index, 1);
        }

        var empProjectMapOptions = $scope.gridEmpProjectMapOptions.data;
        var count = 0;
        for (var i = 0; i < empProjectMapOptions.length; i++) {
            if ($scope.frmEmpMap.Employee.EmployeeID === empProjectMapOptions[i].EmployeeID) {
                count++;
            }
        }
        if (count === 0) {
            $scope.gridEmpProjectMapOptions.data.push({
                EmpProjectMappingID: "",
                EmployeeID: $scope.frmEmpMap.Employee.EmployeeID,
                EmployeeCode: $scope.frmEmpMap.Employee.EmployeeCode,
                EmployeeName: $scope.frmEmpMap.Employee.EmployeeName,
                DesignationName: $scope.frmEmpMap.Employee.DesignationName,
                DepartmentName: $scope.frmEmpMap.Employee.DepartmentName,
                CompanyCode: $scope.CompanyCode,
                UnitCode: $scope.UnitCode,
                ProjectNo: $scope.ProjectNo
            });
            $scope.frmEmpMap.Employee = undefined;

            index = null;
            $('#employeeMapping').modal('hide');
        } else {
            toastr.warning("Duplicate Record", { timeOut: 2000 });
        }
    };

    //******** Save Data***********************

    $scope.SaveData = function () {
        if ($scope.gridEmpProjectMapOptions.data.length > 0) {
            $http({
                method: "post",
                url: MyApp.rootPath + "EmpProjectMapping/InsertUpdateEmpProjectMap",
                datatype: "json",
                data: { masterList: $scope.gridEmpProjectMapOptions.data, formName: $scope.FormTitle, deptName: $scope.MenuName }
            }).then(function (response) {
                if (response.data.Status === "Yes") {
                    OperationMsg(response.data.Mode);
                    $scope.EmpProjectMapDetails($scope.ProjectNo);
                    $scope.isDisabled = true;
                } else {
                    toastr.error("Failed!");
                }
            });
        } else {
            toastr.warning("Please Fill up Empty Field", { timeOut: 2000 });
        }
    };

    $scope.Reset = function () {
        $scope.ProposalNo = "";
        $scope.TherapeuticName = "";
        $scope.ProjectNo = "";
        $scope.GenericStrength = "";
        $scope.DosageForm = "";
        $scope.ProposalDate = "";
        $scope.Status = $scope.ActiveSts;
        $scope.CompanyCode = "";
        $scope.UnitCode = "";
        $scope.CompanyName = "";
        $scope.CompUnitName = "";
        $scope.gridEmpProjectMapOptions.data = [];
    }

    $scope.EmpProjectMapDetails = function (value) {
        $scope.gridEmpProjectMapOptions.data = [];

        $http({
            method: "POST",
            url: MyApp.rootPath + "EmpProjectMapping/EmpProjectMapDetails",
            data: { projNo: value }
        }).then(function (response) {
            if (response.data.length > 0) {
                $scope.gridEmpProjectMapOptions.data = response.data;
            }
            //else {
            //    toastr.warning("No Data Found!");
            //}
        }, function () {
            toastr.warning("Error Occurred!");
        });
    }

    $scope.GetMappingList = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "EmpProjectMapping/GetMappingList",
            data: { unitCode: $scope.UnitCode }
        }).then(function (response) {
            if (response.data.length > 0) {
                $('#ProjectMappingListModal').modal('show');
                $scope.gridProjectMappingListOptions.data = response.data;
            } else {
                toastr.warning("No Data Found!");
            }
        }, function () {
            toastr.warning("Error Occurred!");
        });
    }

    var columnProjecMappingtList = [
        { name: 'Department', displayName: "Department", width: "80" },
        { name: 'ProposalNo', displayName: "Proposal No", width: "150" },
        { name: 'ProposalDate', displayName: "Proposal Date", cellFilter: "FullDateTime", width: "150" },
        { name: 'ProjectNo', displayName: "Project No", width: "150" },
        { name: 'GenericStrength', displayName: "Generic & Strength", width: "280" },
        { name: 'DosageName', displayName: "Dosage Form", width: "120" },
        { name: 'CompanyCode', displayName: "Company Code", visible: false },
        { name: 'CompUnitCode', displayName: "Unit Code", visible: false },
        { name: 'CompanyName', displayName: "Company Name", visible: false },
        { name: 'CompUnitName', displayName: "Unit Name", visible: false }
    ];

    $scope.gridProjectMappingListOptions = {
        enableFiltering: true,
        enableSorting: true,
        enableColumnResizing: true,
        columnDefs: columnProjecMappingtList,
        rowTemplate: rowTemplateSearch()
    };

    function rowTemplateSearch() {
        return '<div ng-class="{ \'grey\':row.entity.ApprovedStatus!=undefiened }" ng-dblclick="grid.appScope.rowDblClickCompSearch(row)" >' +
            '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    }

    $scope.rowDblClickCompSearch = function (row) {
        $scope.Reset();
        $scope.ProposalNo = row.entity.ProposalNo;
        $scope.TherapeuticName = row.entity.TherapeuticName;
        $scope.ProjectNo = row.entity.ProjectNo;
        $scope.GenericStrength = row.entity.GenericStrength;
        $scope.DosageForm = row.entity.DosageName;
        $scope.ProposalDate = $filter('FullDateTime')(row.entity.ProposalDate);

        $scope.CompanyCode = row.entity.CompanyCode;
        $scope.UnitCode = row.entity.CompUnitCode;
        $scope.CompanyName = row.entity.CompanyName;
        $scope.CompUnitName = row.entity.CompUnitName;

        $scope.EmpProjectMapDetails(row.entity.ProjectNo);

        $('#ProjectMappingListModal').modal('hide');
    };
});