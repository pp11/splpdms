app.controller("TSDProjectWiseVendorInformationCtrl", function ($scope, $http, $filter) {
    $scope.EventPerm(4);
    $scope.btnSaveValue = "Save";
    $scope.isDisabled = false;
    $scope.errorClass = false;
    $scope.EntryDate = $.datepicker.formatDate('dd/mm/yy', new Date());
    //**************************TSDProjectWiseVendorInfo******************************//

    $scope.GetTSDProjectWiseVendorInformationList = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "TSDProjectWiseVendorInformation/GetTSDProjectWiseVendorInfo"
        }).then(function (response) {
            if (response.data.length > 0) {
                $('#TSDProjectWiseVendorInfoModal').modal('show');
                $scope.gridTSDProjectWiseVendorInfoOptions.data = response.data;
            } else {
                toastr.warning("No Data Found!");
            }
        }, function () {
            toastr.warning("Error Occurred");
        });
    }
    //*****************************ActiveItemTypeList*******************************//
    $http({
        method: "GET",
        url: MyApp.rootPath + "ItemType/GetActiveItemTypeList"
    }).then(function (response) {
        $scope.ItemType = response.data;
    }, function () {
        toastr.warning("Error Occurred!");
    });
    //*******************************ActivePackSizeList*************************************//
    $http({
        method: "GET",
        url: MyApp.rootPath + "PackSizeInfo/GetActivePackSizeList"
    }).then(function (response) {
        $scope.PackSizes = response.data;
    }, function () {
        toastr.warning("Error Occurred!");
    });
    //*******************************UniList*************************************//
    $http({
        method: "GET",
        url: MyApp.rootPath + "UnitInfo/GetUnitInfo"
    }).then(function (response) {
        $scope.Units = response.data;
    }, function () {
        toastr.warning("Error Occurred!");
    });
    //****************************ActiveCurrencyList*********************************//
    $http({
        method: "GET",
        url: MyApp.rootPath + "CurrencyInfo/GetActiveCurrencyList"
    }).then(function (response) {
        $scope.CurrencyInfo = response.data;
    }, function () {
        toastr.warning("Error Occurred!");
    });
    //******************************************************************************//
    $http({
        method: "GET",
        url: MyApp.rootPath + "CountryInfo/GetActiveCountryList"
    }).then(function (response) {
        $scope.CountryInfo = response.data;
    }, function () {
        toastr.warning("Error Occurred!");
    });
    //*************************GetProposalInfo*******************************************//
    $scope.GetProposalInfo = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "TSDProjectWiseVendorInformation/GetProductProposalListForVendorInfo"
        }).then(function (response) {
            if (response.data.length > 0) {
                $('#AllProposalModal').modal('show');
                $scope.gridAllProposalOptions.data = response.data;
            } else {
                toastr.warning("No Data Found!");
            }
        }, function () {
            toastr.warning("Error Occurred");
        });
    };
    //**************************Docinfo************************************//
    var columnDocList = [

        { name: 'ID', displayName: "ID", visible: false },
        { name: 'PrNo', displayName: "Proposal No", visible: false },
        { name: 'DocName', displayName: "Document Name", width: "450" },
        { name: 'FileName', displayName: "File Name", visible: false },
        { name: 'Size', displayName: "Size", visible: false },
        { name: 'FilePath', displayName: "FilePath", visible: false },
        { name: 'DownloadAction ', enableFiltering: false, displayName: "Action", cellTemplate: '<button class="btn btn-success btn-sm" ng-click="grid.appScope.downloadgridDocOptions(row)"><i class="fa fa-download"></i>&nbspDownload</button>', width: 200 },
        { name: 'ViewAction ', enableFiltering: false, displayName: "Action", cellTemplate: '<button class="btn btn-primary btn-sm"" ng-click="grid.appScope.viewgridDocOptions(row)"><i class="fa fa-eye"></i>&nbspView</button>', width: "200" },
        {
            name: 'DeleteAction', enableFiltering: false, displayName: "Action",
            cellTemplate: '<button class="btn btn-danger btn-sm" ng-click="grid.appScope.deletegridDocOptions(row)"><i class="fa fa-remove"></i>&nbspRemove</button>', width: "200"
        }
    ];
    $scope.gridDocOptions = {
        enableCellEdit: false,
        enableFiltering: true,
        enableSorting: true,
        enableColumnResizing: true,
        columnDefs: columnDocList
        //rowTemplate: rowDoc()
    };
    $scope.viewgridDocOptions = function (row) {
        var src = row.entity.FilePath;
        var win = window.open(src, '_blank');
        win.focus();
    }
    $scope.downloadgridDocOptions = function (row) {
        var src = row.entity.FilePath;
        var fileName = row.entity.FileName.split(".pdf");
        $(".bg-light-blue")
            .append(
            '<a role="button" id="download_PDF" href="' + src + '" download="' + fileName[0] + '">Download</a>');
        $('#download_PDF')[0].click();
        $('#download_PDF').remove();
    }
    $scope.deletegridDocOptions = function (row) {
        var r = confirm("Do You want to Remove?");
        if (r) {
            var FolderName = 'TSDProjectWiseVendorInformation';
            var FileName = row.entity.FileName;
            var ID = row.entity.ID;
            var ProposalNo = row.entity.PrNo;
            $http({
                method: "POST",
                url: MyApp.rootPath + "Home/DeleteDoc",
                params: { FolderName: FolderName, FileName: FileName, ID: ID, PrNo: ProposalNo }
            }).then(function (response) {
                if (response.data.Message != " ") {
                    //$('#TSDProjectWiseVendorInfoModal').modal('show');
                    //$scope.gridDocOptions.data = response.data;
                    toastr.success("Successfully Deleted!");
                    var index = $scope.gridDocOptions.data.indexOf(row.entity);
                    $scope.gridDocOptions.data.splice(index, 1);
                } else {
                    toastr.warning("No Data Found!");
                }
            }, function () {
                toastr.warning("Error Occurred");
            });
        }
    }
    $scope.UploadDocument = function (FolderName, PrNoTxtFldId) {
        var trackNo = '';
        if ($scope.uiID == undefined || $scope.uiID == "") {
            toastr.warning("Upload File: No Saved Data Found!");
            return false;
        } else {
            trackNo = $scope.uiID;
        }
        var prNo = $("#" + PrNoTxtFldId).val();
        var DocName = $("#DocName").val();
        if (DocName == null || DocName == "") {
            toastr.warning("Please Enter File Name");
            return false;
        }
        var fileUpload = $("#DocFile").get(0);
        var files = fileUpload.files;
        if (files.length <= 0) {
            toastr.warning("Please Select a File !");
            return false;
        }
        var name = files[0].name;

        var regex = new RegExp("(.*?)\.(pdf)$");
        if (!(regex.test(name))) {
            $('#DocFile').val('');
            alert('Please select correct file format');
            return false;
        }

        if (files[0].size > 2097152) // 2 mb for bytes.
        {
            $('#DocFile').val('');
            alert("File size must under 2mb!");
            return false;
        }

        if (files.length > 0) {
            if (window.FormData !== undefined) {
                var data = new FormData();
                for (var x = 0; x < files.length; x++) {
                    data.append("file" + x, files[x]);
                }

                $.ajax({
                    type: "POST",
                    url: MyApp.rootPath + 'Home/UploadManager?FolderName=' + FolderName + '&PrNo=' + prNo + '&DocName=' + DocName + '&TrackNo=' + trackNo,
                    contentType: false,
                    processData: false,
                    data: data,
                    success: function (resposnse) {
                        if (resposnse.Message === "done") {
                            //$scope.DocTrackNo = resposnse.TrackNo;
                            $scope.GetDocinfo($scope.uiID);
                            //toastr.success("Successfully Uploaded!");
                        } else {
                            toastr.warning(" Upload Failed!");
                        }
                    },
                    error: function (xhr, status, p3, p4) {
                        var err = "Error " + " " + status + " " + p3 + " " + p4;
                        if (xhr.responseText && xhr.responseText[0] == "{")
                            err = JSON.parse(xhr.responseText).Message;
                        console.log(err);
                    }
                });
            } else {
                alert("This browser doesn't support HTML5 file uploads!");
            }
        }
    };

    $scope.GetDocinfo = function (TrackNo) {
        $scope.gridDocOptions.data = [];
        $http({
            method: "POST",
            url: MyApp.rootPath + "Home/GetDocInfo",
            params: { PrNo: $scope.uiCode, FormName: "frmTSDProjectWiseVendorInformation", TrackNo: TrackNo }
        }).then(function (response) {
            if (response.data.length > 0) {
                //$('#TSDProjectWiseVendorInfoModal').modal('show');
                $scope.gridDocOptions.data = response.data;
            }
        }, function () {
            toastr.warning("Error Occurred");
        });
    }

    //************************gridAllProposalOptions*******************************************//
    var columnAllProposalList = [
        { name: 'Department', displayName: "Department", width: "100" },
        { name: 'ProposalNo', displayName: "Proposal No", width: "100" },
        { name: 'ProposalID', displayName: "ProposalID", visible: false },
        { name: 'ProposalDate', displayName: "Proposal Date", cellFilter: "FullDateTime", width: "100" },
        { name: 'NatureOfProduct', displayName: "NatureOfProduct", visible: false },
        { name: 'ProductNatureName', displayName: "Product Nature Name", visible: false },
        { name: 'TherapeuticClass', displayName: "TherapeuticClass", visible: false },
        { name: 'GenericStrength', displayName: "Generic & Strength", width: "200" },
        { name: 'TherapeuticName', displayName: "Therapeutic Class", width: "180" },

        { name: 'DosageForm', displayName: "DosageForm", visible: false },
        { name: 'DosageName', displayName: "Dosage Form", width: "100" },
        { name: 'Indication', displayName: "Indication", width: "200" },
        { name: 'PackSize', displayName: "PackSize", visible: false },
        { name: 'PackSizeName', displayName: "Pack Size", width: "100" },

        { name: 'RouteOfAdministration', displayName: "RouteOfAdministration", visible: false },
        { name: 'RouteOfAdminName', displayName: "Route Of Admin Name", visible: false },
        { name: 'ModeOfPackaging', displayName: "ModeOfPackaging", visible: false },
        { name: 'PackagingName', displayName: "Packaging Name", visible: false },
        { name: 'TentativePriceRange', displayName: "TentativePriceRange", visible: false },
        { name: 'Reference', displayName: "Reference", visible: false },
        { name: 'UnitSalesMonth', displayName: "UnitSalesMonth", visible: false },
        { name: 'UnitSalesYear', displayName: "UnitSalesYear", visible: false },

        { name: 'ValueSalesYear', displayName: "ValueSalesYear", visible: false },
        { name: 'Remarks', displayName: "Remarks", visible: false },
        { name: 'ProposedByComments', displayName: "ProposedByComments", visible: false },
        { name: 'CheckedStatus', displayName: "CheckedStatus", visible: false },
        { name: 'CheckedDate', displayName: "CheckedDate", cellFilter: "FullDateTime", visible: false },
        { name: 'CheckedByComments', displayName: "CheckedByComments", visible: false }
        //{
        //    name: 'Delete',
        //    cellTemplate: '<button class="btn primary" ng-click="grid.appScope.deleteGridReferenceProductOptionsRow(row)">Delete</button>'
        //}
    ];

    $scope.gridAllProposalOptions = {
        enableFiltering: true,
        enableSorting: true,
        enableColumnResizing: true,
        paginationPageSizes: [8, 16, 24],
        paginationPageSize: 8,
        columnDefs: columnAllProposalList,
        rowTemplate: rowTemplate()
    };

    function rowTemplate() {
        return '<div  ng-dblclick="grid.appScope.rowDblClickComp(row)" >' +
            '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    }
    $scope.rowDblClickComp = function (row) {
        $scope.Reset();
        //$scope.uiID = row.entity.VendorSelectID;
        $scope.uiCode = row.entity.ProposalNo;
        $scope.GenericStrength = row.entity.GenericStrength;
        $scope.DosageForm = row.entity.DosageName;
        $scope.TherapeuticClass = row.entity.TherapeuticName;

        $('#AllProposalModal').modal('hide');
    };

    //*********************grid TSDProjectWiseVendorInfoOptions******************************************//
    var columnTSDProjectWiseVendorInfoList = [
        { name: 'Department', displayName: "Department", width: "80" },
        { name: 'ProposalNo', displayName: "Proposal No", width: "80" },
        { name: 'ProjectNo', displayName: "Project No", width: "100", visible: false },
        { name: 'GenericStrength', displayName: "Generic & Strength", width: "200" },
        { name: 'DosageName', displayName: "Dosage Form", width: "90" },
        { name: 'SelectDate', displayName: "Entry Date", cellFilter: "FullDateTime", width: "90", visible: false },
        { name: 'ItemType', displayName: "Item Type", visible: false },
        { name: 'ItemTypeName', displayName: "Type Name", width: "80", visible: false },
        { name: 'ItemDetails', displayName: "Item Details", width: "150" },
        { name: 'ManufacturerName', displayName: "Manufacturer", width: "150" },
        { name: 'SupplierName', displayName: "Supplier", width: "150" },
        { name: 'LocalAgentName', displayName: "Local Agent", width: "150" },
        { name: 'ItemSpecification', displayName: "Item Specification", visible: false },
        { name: 'PackSizeName', displayName: "Pack Size", width: "90" },
        { name: 'PackSize', displayName: "PackSizeCode", width: "90", visible: false },
        { name: 'MOQ', displayName: "MOQ", width: "90" },
        { name: 'Price', displayName: "Price", width: "90" },
        { name: 'UnitName', displayName: "Unit", width: "90" },
        { name: 'Currency', displayName: "Currency Code", visible: false },
        { name: 'CurrencyName', displayName: "Currency", visible: true, width: "110" },
        { name: 'ManufacturereEmail', displayName: "ManufacturereEmail", visible: false },
        { name: 'SupplierEmail', displayName: "Supplier Email", visible: false },
        { name: 'LocalAgentEmail', displayName: "Local Agent Email", visible: false },
        { name: 'VendorContactNo', displayName: "Vendor Contract No", visible: false },
        { name: 'Country', displayName: "Country", width: "100", visible: false },
        { name: 'CountryName', displayName: "Country Name", width: "100", visible: true }

        //{
        //    name: 'Delete',
        //    cellTemplate: '<button class="btn primary" ng-click="grid.appScope.deleteGridReferenceProductOptionsRow(row)">Delete</button>'
        //}
    ];

    $scope.gridTSDProjectWiseVendorInfoOptions = {
        enableFiltering: true,
        enableSorting: true,
        enableGridMenu: true, // Enables menu
        exporterMenuCsv: true, // Enables CSV export
        exporterMenuExcel: true, // Enables Excel export
        enableColumnResizing: true,
        enablePagination: false,
        //paginationPageSizes: [8, 16, 24],
        //paginationPageSize: 8,
        columnDefs: columnTSDProjectWiseVendorInfoList,
        rowTemplate: rowTsdProjectWiseVendorInfoTemplate()
    };

    function rowTsdProjectWiseVendorInfoTemplate() {
        return '<div  ng-dblclick="grid.appScope.rowDblClickTSDProjectWiseVendorInfo(row)" >' +
            '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    }
    $scope.rowDblClickTSDProjectWiseVendorInfo = function (row) {
        $scope.Reset();
        $scope.DocTrackNo = "";
        $scope.uiID = row.entity.VendorSelectID;
        $scope.uiCode = row.entity.ProposalNo;

        $scope.GenericStrength = row.entity.GenericStrength;
        $scope.DosageForm = row.entity.DosageName;
        $scope.TherapeuticClass = row.entity.TherapeuticName;

        $scope.SelectDate = $filter('FullDateTime')(row.entity.SelectDate);

        $scope.frmTSDProjectWiseVendorInformation.ItemType = row.entity.ItemType;

        $scope.ItemDetails = row.entity.ItemDetails;
        $scope.Specifications = row.entity.ItemSpecification;
        $scope.frmTSDProjectWiseVendorInformation.PackSize = row.entity.PackSize;

        $scope.MOQ = row.entity.MOQ;
        $scope.Price = row.entity.Price;

        $scope.frmTSDProjectWiseVendorInformation.Currency = row.entity.Currency;
        $scope.frmTSDProjectWiseVendorInformation.Unit = row.entity.Unit;
        $scope.ManufacturingName = row.entity.ManufacturerName;
        $scope.ManufacturingEmail = row.entity.ManufacturereEmail;

        $scope.SupplierName = row.entity.SupplierName;
        $scope.SupplierEmail = row.entity.SupplierEmail;
        $scope.LocalAgentName = row.entity.LocalAgentName;
        $scope.LocalAgentEmail = row.entity.LocalAgentEmail;
        $scope.ContactNo = row.entity.VendorContactNo;
        $scope.frmTSDProjectWiseVendorInformation.Country = row.entity.Country;
        $scope.isDisabled = true;
        $scope.btnSaveValue = "Update";
        $('#TSDProjectWiseVendorInfoModal').modal('hide');

        $scope.GetDocinfo($scope.uiID);
    };

    //*********************Insert Or Update TSDProjectWiseVendorInfo******************************************//

    $scope.VendorValidation = function () {
        if (($scope.ManufacturingName === "" || $scope.ManufacturingName == undefined) &&
            ($scope.SupplierName === "" || $scope.SupplierName == undefined) &&
            ($scope.LocalAgentName === "" || $scope.LocalAgentName == undefined)) {
            $scope.errorClass = true;
            return false;
        } else {
            $scope.errorClass = false;
            return true;
        }
    }

    $scope.SaveData = function () {
        if (!$scope.VendorValidation()) {
            return false;
        }
        $scope.SaveDb = {};
        $scope.SaveDb.VendorSelectID = $scope.uiID;
        $scope.SaveDb.ProposalNo = $scope.uiCode;
        $scope.SaveDb.ItemType = $scope.frmTSDProjectWiseVendorInformation.ItemType;

        var selectDate = new Date($scope.SelectDate.split("/").reverse().join("-"));
        var CSelectDate = (selectDate.getMonth() + 1) + '/' + selectDate.getDate() + '/' + selectDate.getFullYear();

        $scope.SaveDb.SelectDate = CSelectDate;

        $scope.SaveDb.ItemDetails = $scope.ItemDetails;
        $scope.SaveDb.ItemSpecification = $scope.Specifications;
        $scope.SaveDb.PackSize = $scope.frmTSDProjectWiseVendorInformation.PackSize;

        $scope.SaveDb.MOQ = $scope.MOQ;
        $scope.SaveDb.Price = $scope.Price;

        $scope.SaveDb.Currency = $scope.frmTSDProjectWiseVendorInformation.Currency;
        $scope.SaveDb.ManufacturerName = $scope.ManufacturingName;
        $scope.SaveDb.ManufacturereEmail = $scope.ManufacturingEmail;

        $scope.SaveDb.SupplierName = $scope.SupplierName;
        $scope.SaveDb.SupplierEmail = $scope.SupplierEmail;
        $scope.SaveDb.LocalAgentName = $scope.LocalAgentName;
        $scope.SaveDb.LocalAgentEmail = $scope.LocalAgentEmail;
        $scope.SaveDb.VendorContactNo = $scope.ContactNo;
        $scope.SaveDb.Country = $scope.frmTSDProjectWiseVendorInformation.Country;
        $scope.SaveDb.UnitID = $scope.frmTSDProjectWiseVendorInformation.UnitID;

        var fromTitle = $scope.FormTitle;
        var menuHeadName = $scope.MenuName;

        //alert($scope.SaveDb.SelectDate);
        console.log($scope.SaveDb)
        $http({
            method: "post",
            url: MyApp.rootPath + "TSDProjectWiseVendorInformation/InsertOrUpdateTSDProjectWiseVendorInfo",
            datatype: "json",
            data: { tSDProjectWiseVendorInfo: $scope.SaveDb, formName: fromTitle, deptName: menuHeadName }
        }).then(function (response) {
            if (response.data.Status == "Yes") {
                $scope.btnSaveValue = "Update";
                $scope.isDisabled = true;
                OperationMsg(response.data.Mode);
                //$scope.uiCode = response.data.Code;
                $scope.uiID = response.data.ID;
                $scope.GetDocinfo($scope.uiID);
            } else {
                toastr.error("Failed!");
            }
        });
    };

    //*******************Reset***************************************************//
    $scope.Reset = function () {
        $scope.btnSaveValue = "Save";
        $scope.isDisabled = false;
        $scope.errorClass = false;
        $scope.DocTrackNo = "";
        $scope.uiID = "";
        $scope.uiCode = "";
        $scope.TherapeuticClass = "";
        $scope.GenericStrength = "";
        $scope.DosageForm = "";

        $scope.SelectDate = $.datepicker.formatDate('dd/mm/yy', new Date());
        $scope.frmTSDProjectWiseVendorInformation.ItemType = undefined;

        $scope.ItemDetails = "";
        $scope.Specifications = "";
        $scope.frmTSDProjectWiseVendorInformation.PackSize = undefined;

        $scope.MOQ = "";
        $scope.Price = "";

        $scope.frmTSDProjectWiseVendorInformation.Currency = undefined;
        $scope.frmTSDProjectWiseVendorInformation.Unit = undefined;
        $scope.frmTSDProjectWiseVendorInformation.Country = undefined;
        $scope.ManufacturingName = "";
        $scope.ManufacturingEmail = "";

        $scope.SupplierName = "";
        $scope.SupplierEmail = "";
        $scope.LocalAgentName = "";
        $scope.LocalAgentEmail = "";
        $scope.ContactNo = "";
        $scope.gridDocOptions.data = [];
        var fileElement = angular.element('#DocFile');
        angular.element(fileElement).val(null);
        $scope.DocName = "";
    };
});