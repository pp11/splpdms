app.controller("myCtrl", function ($scope, $http, $filter) {
    //$scope.EventPerm(134);

        $http({
            method: "GET",
            url: MyApp.rootPath + "PurchaseReqRld/GetProjectListForReport",
            data: { projNo: $scope.ProjectNo }
        }).then(function (response) {
            if (response.data.length > 0) {
                $scope.gridEmpProjectMapOptions.data = response.data;
            } else {
                toastr.warning("No Data Found!");
            }
        }, function () {
            toastr.warning("Error Occurred!");
        });

    var columnAnnexStatus = [
        { name: 'RequisitionRldID', visible: false },
        { name: 'ProjectNo', displayName: "Project No", width: "100" },
        { name: 'RequisitionRldNo', displayName: "Requisition No", width: "150" },
        { name: 'RequisitionRldDate', displayName: "Date", cellFilter: "FullDateTime", width: "120" },
        { name: 'GenericStrength', displayName: "Generic Strength", width: "250" },
        { name: 'DosageName', displayName: "Dosage Form", width: "110" },
        { name: 'DepartmentName', displayName: "Department", width: "150" },
        { name: 'Department', displayName: "Department Type", width: "80" },
        { name: 'MasterRemarks', displayName: "Requisition Remarks", width: "150"  },
        { name: 'BrandName', vdisplayName: "Brand", width: "150" },
        { name: 'Manufacturer', displayName: "Manufacturer", width: "150" },
        { name: 'ModeOfPackaging', displayName: "Packing Mode", width: "150"  },
        { name: 'NdcNo', displayName: "NDC No", width: "150"  },
        { name: 'CountryName', displayName: "Country", width: "150" },
        { name: 'Purpose', displayName: "Purpose", width: "150"  },
        { name: 'QtyPerLot', displayName: "Qty/Lot", width: "150"  },
        { name: 'RequiredNoOfLot', displayName: "Required Lot", width: "150" },
        { name: 'SapPrNo', displayName: "Sap PR No", width: "150" },
        { name: 'SapPrDate', displayName: "PR Date", width: "150"},
        { name: 'ShelfLife', displayName: "Shelf Life", width: "150"},
        { name: 'StorageCondition', displayName: "Storage Condition", width: "150" },
        { name: 'RequisitionFinalizeMstID', visible: false},
        { name: 'UnitMeasure', displayName: "Unit", width: "150"},
        { name: 'Remarks', displayName: "Remarks", width: "150" }
    ];

    $scope.gridEmpProjectMapOptions = {
        enableFiltering: true,
        enableSorting: true,
        editable: false,
        enableColumnResizing: true,
        columnDefs: columnAnnexStatus,
        enableHorizontalScrollbar: true,
        enableVerticalScrollbar: true,
        enableGridMenu: true,
        enableSelectAll: true,
        exporterCsvFilename: 'RLD_Requisition_List.csv',
        exporterPdfDefaultStyle: { fontSize: 9, overflow: 'wordbreak' },
        exporterPdfTableStyle: { margin: [0, 0, 0, 0] },
        exporterPdfTableHeaderStyle: { fontSize: 10, bold: true, italics: false, color: 'black' },
        exporterPdfHeader: { text: "RLD Requisition List", style: 'headerStyle' },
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
        exporterPdfOrientation: 'landscape',
        exporterPdfPageSize: 'a4',
        exporterPdfMaxGridWidth: 680,
        exporterCsvLinkElement: angular.element(document.querySelectorAll(".custom-csv-link-location"))
    };

    $scope.Reset = function () {
        $scope.gridEmpProjectMapOptions.data = [];
        $scope.ProjectNo = "";
        $scope.GenericStrength = "";
        $scope.TherapeuticName = "";
        $scope.DosageName = "";
        $scope.CompanyName = "";
        $scope.CompUnitName = "";
    }
});