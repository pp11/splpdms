app.controller("myCtrl", function ($scope, $http, $filter) {
    $scope.EventPerm(134);
    $scope.GetProjectForReport = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "EmpProjectMapping/GetProjectForReport"
        }).then(function (response) {
            if (response.data !== "") {
                $scope.Employees = response.data;
            } else {
                toastr.warning("No Data Found!");
            }
        }, function () {
            toastr.warning("Error Occurred!");
        });
    };
    $scope.GetProjectinfo = function () {
        $scope.GenericStrength = $scope.frmRptEmpProjectMapping.ProjectInfo.GenericStrength;
        $scope.TherapeuticName = $scope.frmRptEmpProjectMapping.ProjectInfo.TherapeuticName;
        $scope.DosageName = $scope.frmRptEmpProjectMapping.ProjectInfo.DosageName;
    };

    $scope.GetProjectForReport();

    $scope.EmpProjectMapDetails = function () {
        $scope.gridEmpProjectMapOptions.data = [];

        $http({
            method: "POST",
            url: MyApp.rootPath + "EmpProjectMapping/EmpProjectMapDetailsForReport",
            data: { projNo: $scope.frmRptEmpProjectMapping.ProjectInfo.ProjectNo }
        }).then(function (response) {
            if (response.data.length > 0) {
                $scope.gridEmpProjectMapOptions.data = response.data;
            } else {
                toastr.warning("No Data Found!");
            }
        }, function () {
            toastr.warning("Error Occurred!");
        });
    }

    var columnEmpMap = [
        { name: 'EmpProjectMappingID', visible: false },
        { name: 'ProjectNo', width: "90" },
        { name: 'EmployeeID', displayName: "Employee ID", visible: false },
        { name: 'EmployeeCode', displayName: "Employee Code", width: "130" },
        { name: 'EmployeeName', displayName: "Employee Name", width: "200" },
        { name: 'DesignationName', displayName: "Designation", width: "150" },
        { name: 'DepartmentName', displayName: "Department", width: "220" },
        { name: 'AssignBy', displayName: "Assign By", width: "180" },
        { name: 'AssignByDesignationName', displayName: "Department", width: "150" },
        { name: 'AssignDate', displayName: "Assign Date", width: "120", cellFilter: "FullDateTime" },
        { name: 'CompanyCode', displayName: "CompanyCode", visible: false },
        { name: 'UnitCode', displayName: "CompUnitCode", visible: false }
    ];

    $scope.gridEmpProjectMapOptions = {
        enableFiltering: true,
        enableSorting: true,
        editable: false,
        enableColumnResizing: true,
        columnDefs: columnEmpMap,

        enableGridMenu: true,
        enableSelectAll: true,
        exporterCsvFilename: 'Emp_Project_Mapping.csv',
        exporterPdfDefaultStyle: { fontSize: 9 },
        exporterPdfTableStyle: { margin: [0, 10, 10, 0] },
        exporterPdfTableHeaderStyle: { fontSize: 10, bold: true, italics: false, color: 'black' },
        exporterPdfHeader: { text: "Employee Project Mapping Report", style: 'headerStyle' },
        exporterPdfFooter: function (currentPage, pageCount) {
            return { text: currentPage.toString() + ' of ' + pageCount.toString(), style: 'footerStyle' };
        },
        exporterPdfCustomFormatter: function (docDefinition) {
            docDefinition.styles.headerStyle = { fontSize: 22, bold: true, alignment: 'center' };
            docDefinition.styles.footerStyle = { fontSize: 10, bold: true };
            return docDefinition;
        },
        exporterFieldCallback: function (grid, row, col, input) {
            if (col.cellFilter) { // check if any filter is applied on the column
                var filters = col.cellFilter.split('|'); // get all the filters applied
                angular.forEach(filters,
                    function (filter) {
                        var filterName = filter.split(':')[0]; // fetch filter name
                        var filterParams = filter.split(':').splice(1); //fetch all the filter parameters
                        filterParams.unshift(input); // insert the input element to the filter parameters list
                        var filterFn = $filter(filterName); // filter function
                        // call the filter, with multiple filter parameters.
                        //'Apply' will call the function and pass the array elements as individual parameters to that function.
                        input = filterFn.apply(this, filterParams);
                    });
                return input;
            }
            else
                return input;
        },

        exporterPdfOrientation: 'portrait',
        exporterPdfPageSize: 'A4',
        exporterPdfMaxGridWidth: 470,
        exporterCsvLinkElement: angular.element(document.querySelectorAll(".custom-csv-link-location"))
    };

    $scope.Reset = function () {
        $scope.gridEmpProjectMapOptions.data = [];
        $scope.frmRptEmpProjectMapping.ProjectInfo = undefined;
        $scope.GenericStrength = "";
        $scope.TherapeuticName = "";
        $scope.DosageName = "";
    }
});