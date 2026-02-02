app.controller("myCtrl", function ($scope, $http, $filter) {
    $scope.Status = $scope.ActiveSts;
    //$scope.frmEmpProposalMapping.$invalid = true;
    //$scope.$watch('frmEmpProposalMapping', function (a, b) {
    // $scope.frmEmpProposalMapping.$setValidity('custom', true, window);
    // });
    var index = null;
    $scope.AssignDate = $.datepicker.formatDate('dd/mm/yy', new Date());
    $scope.EventPerm(158);

    $scope.btnSaveValue = "Save";

    $scope.GetEmployeeList = function () {
        $http({
            method: "POST",
            url: MyApp.rootPath + "EmployeeInfo/GetEmployeeByDeptAndUnit",
            data: { unitCode: $scope.UnitCode }
        }).then(function (response) {
            if (response.data.length > 0) {
                $('#employeeMapping').modal('show');
                $scope.Employees = response.data;
            } else {
                toastr.warning("No Data Found!");
            }
        },
            function () {
                toastr.warning("Error Occurred!");
            });
    }

    $scope.GetProposalList = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "EmpProposalMapping/GetProposalList",
        }).then(function (response) {
            if (response.data.length > 0) {
                $('#ProposalListModal').modal('show');
                $scope.gridProposalListOptions.data = response.data;
                //$scope.frmEmpProposalMapping.$setValidity('custom', false, window);
            } else {
                toastr.warning("No Data Found!");
            }
        }, function () {
            toastr.warning("Error Occurred!");
        });
    }

    var columnProposalList = [
        { name: 'Department', displayName: "Department", width: "80" },
        { name: 'ProposalNo', displayName: "Proposal No", width: "170" },
        { name: 'ProposalDate', displayName: "Proposal Date", cellFilter: "FullDateTime", width: "170" },
        { name: 'GenericStrength', displayName: "Generic & Strength", width: "350" },
        { name: 'DosageName', displayName: "Dosage Form", width: "180" },
        { name: 'ProductNatureName', displayName: "Product Nature", width: "180" },
        { name: 'PackSizeName', displayName: "Pack Size", width: "150" },
        { name: 'EmployeeName', displayName: "Initiator", width: "180" },
        //{ name: 'CompanyCode', displayName: "Company Code", visible: false },
        //{ name: 'CompUnitCode', displayName: "Unit Code", visible: false },
        //{ name: 'CompanyName', displayName: "Company Name", visible: false },
        //{ name: 'CompUnitName', displayName: "Unit Name", visible: false }
    ];

    $scope.gridProposalListOptions = {
        enableFiltering: true,
        enableSorting: true,
        enableColumnResizing: true,
        columnDefs: columnProposalList,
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
        //$scope.ProposalNo = row.entity.ProposalNo;
        $scope.GenericStrength = row.entity.GenericStrength;
        $scope.DosageForm = row.entity.DosageName;
        $scope.EmployeeName = row.entity.EmployeeName;
        $scope.PackSizeName = row.entity.PackSizeName;
        $scope.ProductNatureName = row.entity.ProductNatureName;
        $scope.ProposalDate = $filter('FullDateTime')(row.entity.ProposalDate);

        //$scope.CompanyCode = row.entity.CompanyCode;
        //$scope.UnitCode = row.entity.CompUnitCode;
        //$scope.CompanyName = row.entity.CompanyName;
        //$scope.CompUnitName = row.entity.CompUnitName;
        $scope.EmpProposalMapDetails(row.entity.ProposalNo);
        $('#ProposalListModal').modal('hide');
    };

    var columnEmpMap = [
        { name: 'MappingID', visible: false },
        { name: 'ProposalNo', visible: false },
        { name: 'EmployeeID', displayName: "Employee ID", visible: false },
        { name: 'EmployeeCode', displayName: "Employee Code", width: "120" },
        { name: 'EmployeeName', displayName: "Employee Name", width: "350" },
        { name: 'DesignationName', displayName: "Designation", width: "200" },
        { name: 'DepartmentName', displayName: "Department", width: "200" },
        { name: 'AssignDate', displayName: "Assign Date", width: "120", visible: false },
        //{ name: 'CompanyCode', displayName: "CompanyCode", visible: false },
        //{ name: 'UnitCode', displayName: "CompUnitCode", visible: false },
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
        index = $scope.gridEmpProposalMapOptions.data.indexOf(row.entity);
    };

    $scope.gridEmpDelete = function (row) {
        index = $scope.gridEmpProposalMapOptions.data.indexOf(row.entity);
        $scope.gridEmpProposalMapOptions.data.splice(index, 1);

        if (row.entity.EmpProposalMappingID !== "") {
            $http({
                method: "POST",
                url: MyApp.rootPath + "EmpProposalMapping/DeleteEmployeeMap",
                datatype: "json",
                data: { empMapID: row.entity.MappingID, formName: $scope.FormTitle, ProposalNo: row.entity.ProposalNo, }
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

    $scope.gridEmpProposalMapOptions = {
        enableFiltering: true,
        enableSorting: true,
        editable: false,
        enableColumnResizing: true,
        columnDefs: columnEmpMap,
        rowTemplate: rowTemplate()
    };

    $scope.addItemEmpGrid = function () {
        if (index !== null) {
            $scope.gridEmpProposalMapOptions.data.splice(index, 1);
        }

        var empProposalMapOptions = $scope.gridEmpProposalMapOptions.data;
        var count = 0;
        for (var i = 0; i < empProposalMapOptions.length; i++) {
            if ($scope.frmEmpMap.Employee.EmployeeID === empProposalMapOptions[i].EmployeeID) {
                count++;
            }
        }
        if (count === 0) {
            $scope.gridEmpProposalMapOptions.data.push({
                MappingID: "",
                EmployeeID: $scope.frmEmpMap.Employee.EmployeeID,
                EmployeeCode: $scope.frmEmpMap.Employee.EmployeeCode,
                EmployeeName: $scope.frmEmpMap.Employee.EmployeeName,
                DesignationName: $scope.frmEmpMap.Employee.DesignationName,
                DepartmentName: $scope.frmEmpMap.Employee.DepartmentName,
                //CompanyCode: $scope.CompanyCode,
                //UnitCode: $scope.UnitCode,
                ProposalNo: $scope.ProposalNo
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
        if ($scope.gridEmpProposalMapOptions.data.length > 0) {
            $http({
                method: "post",
                url: MyApp.rootPath + "EmpProposalMapping/InsertUpdateEmpProposalMap",
                datatype: "json",
                data: { masterList: $scope.gridEmpProposalMapOptions.data, formName: $scope.FormTitle, deptName: $scope.MenuName }
            }).then(function (response) {
                if (response.data.Status === "Yes") {
                    OperationMsg(response.data.Mode);
                    $scope.EmpProposalMapDetails($scope.ProposalNo);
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
        $scope.ProposalNo = "";
        $scope.GenericStrength = "";
        $scope.DosageForm = "";
        $scope.ProposalDate = "";
        $scope.Status = $scope.ActiveSts;
        //$scope.CompanyCode = "";
        //$scope.UnitCode = "";
        //$scope.CompanyName = "";
        //$scope.CompUnitName = "";
        $scope.gridEmpProposalMapOptions.data = [];
    }

    $scope.EmpProposalMapDetails = function (value) {
        $scope.gridEmpProposalMapOptions.data = [];

        $http({
            method: "POST",
            url: MyApp.rootPath + "EmpProposalMapping/EmpProposalMapDetails",
            data: { projNo: value }
        }).then(function (response) {
            if (response.data.length > 0) {
                $scope.gridEmpProposalMapOptions.data = response.data;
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
            url: MyApp.rootPath + "EmpProposalMapping/GetMappingList",
            data: { unitCode: $scope.UnitCode }
        }).then(function (response) {
            if (response.data.length > 0) {
                $('#ProposalMappingListModal').modal('show');
                $scope.gridProposalMappingListOptions.data = response.data;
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
        { name: 'ProposalNo', displayName: "Proposal No", width: "150" },
        { name: 'GenericStrength', displayName: "Generic & Strength", width: "280" },
        { name: 'DosageName', displayName: "Dosage Form", width: "120" },
        //{ name: 'CompanyCode', displayName: "Company Code", visible: false },
        //{ name: 'CompUnitCode', displayName: "Unit Code", visible: false },
        //{ name: 'CompanyName', displayName: "Company Name", visible: false },
        //{ name: 'CompUnitName', displayName: "Unit Name", visible: false }
    ];

    $scope.gridProposalMappingListOptions = {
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
        $scope.ProposalNo = row.entity.ProposalNo;
        $scope.GenericStrength = row.entity.GenericStrength;
        $scope.DosageForm = row.entity.DosageName;
        $scope.ProposalDate = $filter('FullDateTime')(row.entity.ProposalDate);

        //$scope.CompanyCode = row.entity.CompanyCode;
        //$scope.UnitCode = row.entity.CompUnitCode;
        //$scope.CompanyName = row.entity.CompanyName;
        //$scope.CompUnitName = row.entity.CompUnitName;

        $scope.EmpProposalMapDetails(row.entity.ProposalNo);

        $('#ProposalMappingListModal').modal('hide');
    };
});