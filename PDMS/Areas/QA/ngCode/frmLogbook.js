app.controller("LogbookCtrl", function ($scope, $http, $filter) {
    $scope.EventPerm(96);
    $scope.btnSaveValue = "Save";

    $scope.PoDate = $.datepicker.formatDate('dd/mm/yy', new Date());

    var index = "";

    $scope.GetProjectInfo = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "Logbook/GetProjectListForLogbook"
        }).then(function (response) {
            if (response.data.length > 0) {
                $('#AllProjectModal').modal('show');
                $scope.gridAllProjectOptions.data = response.data;
            } else {
                toastr.warning("No Data Found!");
            }
        }, function () {
            toastr.warning("Error Occurred");
        });
    };
    var columnAllProjectList = [
        { name: 'Department', displayName: "Department", width: "100" },
        { name: 'ProjectNo', displayName: "Project No", width: "120" },
        { name: 'GenericStrength', displayName: "Generic & Strength", width: "450" },
        { name: 'DosageName', displayName: "Dosage Form", width: "300" }

    ];
    $scope.gridAllProjectOptions = {
        enableFiltering: true,
        enableSorting: true,
        enableColumnResizing: true,
        paginationPageSizes: [8, 16, 24],
        paginationPageSize: 8,
        columnDefs: columnAllProjectList,
        rowTemplate: rowAllProjectTemplate()
    };
    function rowAllProjectTemplate() {
        return '<div  ng-dblclick="grid.appScope.rowAllProjectDblClickComp(row)" >' +
            '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    }
    $scope.rowAllProjectDblClickComp = function (row) {
        $scope.Reset();

        $scope.ProjectNo = row.entity.ProjectNo;
        $scope.GenericStrength = row.entity.GenericStrength;
        $scope.DosageName = row.entity.DosageName;

        $http({
            method: "POST",
            url: MyApp.rootPath + "Logbook/GetRequisitionInfoByProjectNo",
            datatype: "json",
            data: { ProjectNo: $scope.ProjectNo }
        }).then(function (response) {
            if (response.data.length > 0) {
                $scope.gridRequisitionInfoOptions.data = response.data;
                $scope.RequisitionNoPlaceholder = "Please Double Click Here";
                $scope.RequisitionNoClass = "form-white clickable";
            } else {
                toastr.warning("No Data Found!");
            }
        }, function () {
            toastr.warning("Error Occurred!");
        });

        $('#AllProjectModal').modal('hide');
    };

    $scope.GetRequisitionInfo = function () {
        if ($scope.ProjectNo == undefined || $scope.ProjectNo == "") {
            return false;
        }
        else {
            if ($scope.uiID == '' || $scope.uiID == undefined) {
                $('#RequisitionInfoModal').modal('show');
            }
            else {
                return false;
            }

        }
    }
    var columnRequisitionInfoList = [
        { name: 'RequisitionNo', displayName: "RequisitionNo ", width: "100" },
        { name: 'RequisitionDate', displayName: "Requisition Date ", cellFilter: "FullDateTime", width: "100" },
        { name: 'PoNo', displayName: "PoNo ", width: "100" },
        { name: 'PoDate', displayName: "Po Date", cellFilter: "FullDateTime", width: "80" },
        { name: 'UnitMeasure', displayName: "UnitMeasure ", visible: false },
        { name: 'ItemTypeCode', displayName: "ItemTypeCode ", visible: false },
        { name: 'ItemTypeName', displayName: "Item Type Name ", width: "120" },
        { name: 'ItemName', displayName: "Item Name ", width: "200" },
        { name: 'Qty', displayName: "Received Qty ", width: "200" },
        { name: 'Specification', displayName: "Specification", width: "150" },
        { name: 'MicrobiologyStatus', displayName: "Microbiology Status", width: "150" },
        { name: 'DepartmentName', displayName: "Department Name", width: "150" },
        { name: 'ManufacturerName', displayName: "Manufacturer", width: "225" },
        { name: 'SupplierName', displayName: "Supplier", width: "300" },
        { name: 'LocalAgentName', displayName: "Local Agent Name", width: "100" }


    ];
    $scope.gridRequisitionInfoOptions = {
        enableFiltering: true,
        enableSorting: true,
        enableColumnResizing: true,
        paginationPageSizes: [8, 16, 24],
        paginationPageSize: 8,
        columnDefs: columnRequisitionInfoList,
        rowTemplate: rowRequisitionInfoTemplate()
    };
    function rowRequisitionInfoTemplate() {
        return '<div  ng-dblclick="grid.appScope.rowRequisitionInfoDblClickComp(row)" >' +
            '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    }
    $scope.rowRequisitionInfoDblClickComp = function (row) {
        $scope.RequisitionNo = row.entity.RequisitionNo;
        $scope.RequisitionDate = $filter('FullDateTime')(row.entity.RequisitionDate);
        $scope.PoNo = row.entity.PoNo;
        $scope.PoDate = $filter('FullDateTime')(row.entity.PoDate);
        $scope.UnitMeasure = row.entity.UnitMeasure;
        $scope.ItemTypeCode = row.entity.ItemTypeCode;
        $scope.ItemTypeName = row.entity.ItemTypeName;
        $scope.ItemName = row.entity.ItemName;
        $scope.ReceiveQty = row.entity.Qty;
        $scope.Specification = row.entity.Specification;
        $scope.DepartmentName = row.entity.DepartmentName;
        $scope.ManufacturerName = row.entity.ManufacturerName;
        $scope.SupplierName = row.entity.SupplierName;
        $scope.LocalAgentName = row.entity.LocalAgentName;
        $scope.uiID = "";
        $scope.MfgDate = "";
        $scope.ExpireDate = "";
        $scope.BatchNo = "";
        $scope.gridDocOptions.data = [];
        var fileElement = angular.element('#DocFile');
        angular.element(fileElement).val(null);
        $scope.DocName = "";
        $scope.MicrobiologyStatus = row.entity.MicrobiologyStatus;
        $scope.Remarks = "";

        $('#RequisitionInfoModal').modal('hide');
    };

    //$scope.GetItemInfo = function () {
    //    $scope.ItemName = $scope.frmLogbook.ItemType.ItemName;
    //    $scope.Specification = $scope.frmLogbook.ItemType.Specification;
    //    $scope.MOQ = $scope.frmLogbook.ItemType.MOQ;
    //    $scope.dptShortName = $scope.frmLogbook.ItemType.DptShortName;
    //    $scope.Qty = $scope.frmLogbook.ItemType.Qty;
    //    $http({
    //        method: "POST",
    //        url: MyApp.rootPath + "Logbook/GetQuotationDtlInfoByQuotationMstID",
    //        datatype: "json",
    //        data: { QuotationMstID: $scope.frmLogbook.ItemType.QuotationMstID }
    //    }).then(function (response) {
    //        if (response.data.length > 0) {
    //            $scope.gridLogbookDtlOptions.data = response.data;
    //        } else {
    //            toastr.warning("No Data Found!");
    //        }
    //    }, function () {
    //        toastr.warning("Error Occurred!");
    //    });
    //}

    //var columnLogbookDtlInfo = [

    //    { name: 'ItemTypeCode', displayName: "ItemTypeCode ", visible: false },
    //    { name: 'ItemTypeName', displayName: " Item Type", width: "150" },
    //    { name: 'ItemName', displayName: "Item Name ", width: "150" },
    //    //{ name: 'ItemDetails', displayName: "Item Details ", width: "150" },
    //    { name: 'Specificaton', displayName: "Specificaton ", width: "150" },
    //    { name: 'UnitMeasure', displayName: "Unit", width: "70" },
    //    { name: 'Qty', displayName: "Qty", width: "70" },
    //    { name: 'UnitPrice', displayName: "Price", width: "80" },
    //    { name: 'MOQ', displayName: "MOQ", width: "70" },

    //    { name: 'NoOfBatch', displayName: "No. Of Batch", width: "100" },
    //    { name: 'QtyPerBatch', displayName: "Qty Per Batch", width: "100" },
    //    //{ name: 'UnitPrice', displayName: "UnitPrice", width: "100" },
    //    { name: 'SapPrNo', displayName: "Sap Pr No", width: "100" },
    //    { name: 'SapPrDate', displayName: "Sap Pr Date", width: "100" },
    //    { name: 'SapPoNo', displayName: "Sap Po No", width: "100" },
    //    { name: 'SapPoDate', displayName: "Sap Po Date", width: "100" },
    //    { name: 'TentativeDeliveryDate', displayName: "Tentative Delivery Date", width: "100" },
    //    { name: 'Remarks', displayName: "Remarks", width: "100" },
    //    {
    //        name: 'Action ', enableFiltering: false, enableSorting: false, width: "100",
    //        cellTemplate: '<div style="text-align:center;position: relative;width:100%;padding:2px 2px 2px 6px;"><button  class="btn btn-success btn-sm" ng-click="grid.appScope.editgridLogbookDtlOptionsRow(row)"><i class="fa fa-edit"></i>&nbspEdit</button></div>'
    //    },
    //    {
    //        name: 'Action', enableFiltering: false, enableSorting: false, width: "100",
    //        cellTemplate: '<div style="text-align:center;position: relative;width:100%;padding:2px 2px 2px 6px;"><button  class="btn btn-danger btn-sm" ng-click="grid.appScope.deletegridLogbookDtlOptionsRow(row)"><i class="fa fa-remove"></i>&nbspRemove</button></div>'
    //    }
    //];
    //$scope.gridLogbookDtlOptions = {
    //    enableFiltering: true,
    //    enableCellEditing: false,
    //    enableSorting: true,
    //    enableColumnResizing: true,
    //    paginationPageSizes: [8, 16, 24],
    //    paginationPageSize: 8,
    //    columnDefs: columnLogbookDtlInfo

    //};
    //$scope.addItemgridLogbookDtlOptions = function () {
    //    if (index != null) {
    //        $scope.gridLogbookDtlOptions.data.splice(index, 1);
    //    }
    //    $scope.gridLogbookDtlOptions.data.push({
    //        ItemTypeCode: $scope.ItemTypeCodeModal, ItemName: $scope.ItemNameModal,
    //        ItemTypeName: $scope.ItemTypeNameModal, Specificaton: $scope.SpecificationModal,
    //        UnitMeasure: $scope.UnitMeasureModal, Qty: $scope.QtyModal, UnitPrice: $scope.PriceModal,
    //        MOQ: $scope.MOQModal, NoOfBatch: $scope.NoOfBatchModal,
    //        QtyPerBatch: $scope.QtyPerBatchModal, SapPrNo: $scope.SapPrNoModal,
    //        SapPrDate: $scope.SapPrDateModal, SapPoNo: $scope.SapPoNoModal,
    //        SapPoDate: $scope.SapPoDateModal, TentativeDeliveryDate: $scope.TentativeDeliveryDateModal,
    //        Remarks: $scope.RemarksModal
    //    });
    //    $scope.ItemTypeCodeModalModal = "";
    //    $scope.ItemTypeNameModal = "";
    //    $scope.ItemNameModal = "";
    //    $scope.SpecificationModal = "";
    //    $scope.UnitMeasureModal = "";
    //    $scope.QtyModal = "";
    //    $scope.PriceModal = "";
    //    $scope.MOQModal = "";
    //    $scope.NoOfBatchModal = "";
    //    $scope.QtyPerBatchModal = "";
    //    $scope.TentativeDeliveryDateModal = "";
    //    $scope.SapPrNoModal = "";
    //    $scope.SapPrDateModal = "";
    //    $scope.SapPoNoModal = "";
    //    $scope.SapPoDateModal = "";
    //    $scope.RemarksModal = "";
    //    index = null;
    //    $('#PRDetailsModal').modal('hide');
    //};
    //$scope.editgridLogbookDtlOptionsRow = function (row) {
    //    $('#PRDetailsModal').modal('show');
    //    $scope.ItemTypeCodeModal = row.entity.ItemTypeCode;
    //    $scope.ItemTypeNameModal = row.entity.ItemTypeName;
    //    $scope.ItemNameModal = row.entity.ItemName;
    //    $scope.SpecificationModal = row.entity.Specificaton;
    //    $scope.UnitMeasureModal = row.entity.UnitMeasure;
    //    $scope.QtyModal = row.entity.Qty;
    //    $scope.PriceModal = row.entity.UnitPrice;
    //    $scope.MOQModal = row.entity.MOQ;
    //    $scope.NoOfBatchModal = row.entity.NoOfBatch;
    //    $scope.QtyPerBatchModal = row.entity.QtyPerBatch;
    //    $scope.TentativeDeliveryDateModal = row.entity.TentativeDeliveryDate;
    //    $scope.SapPrNoModal = row.entity.SapPrNo;
    //    $scope.SapPrDateModal = row.entity.SapPrDateModal;
    //    $scope.SapPoNoModal = row.entity.SapPoNo;
    //    $scope.SapPoDateModal = row.entity.SapPoDate;
    //    $scope.RemarksModal = row.entity.Remarks;

    //    index = $scope.gridLogbookDtlOptions.data.indexOf(row.entity);

    //};
    //$scope.deletegridLogbookDtlOptionsRow = function (row) {
    //    index = $scope.gridLogbookDtlOptions.data.indexOf(row.entity);
    //    $scope.gridLogbookDtlOptions.data.splice(index, 1);

    //};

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
            var prNo = row.entity.PrNo;
            $http({
                method: "POST",
                url: MyApp.rootPath + "Home/DeleteDoc",
                params: { FolderName: FolderName, FileName: FileName, ID: ID, PrNo: prNo }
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
            params: { PrNo: $scope.ProjectNo, FormName: "frmLogbook", TrackNo: TrackNo }
        }).then(function (response) {
            if (response.data.length > 0) {
                //$('#TSDProjectWiseVendorInfoModal').modal('show');
                $scope.gridDocOptions.data = response.data;
            }
        }, function () {
            toastr.warning("Error Occurred");
        });
    }

    //**************************Save & Reset************************************//
    $scope.SaveData = function () {
        //alert($scope.EndDate);
        var rDate = new Date($scope.RequisitionDate.split("/").reverse().join("-"));
        var requisitionDate = (rDate.getMonth() + 1) + '/' + rDate.getDate() + '/' + rDate.getFullYear();
        // var fDate = new Date($scope.FinalizeDate.split("/").reverse().join("-"));
        // var finalizeDate = (fDate.getMonth() + 1) + '/' + fDate.getDate() + '/' + fDate.getFullYear();
        //var enDate = new Date($scope.EntryDate.split("/").reverse().join("-"));
        //var entryDate = (enDate.getMonth() + 1) + '/' + enDate.getDate() + '/' + enDate.getFullYear();
        //var pDate = new Date($scope.PoDate.split("/").reverse().join("-"));
        //var poDate = (pDate.getMonth() + 1) + '/' + pDate.getDate() + '/' + pDate.getFullYear();
        var mfgDate = null;
        var expireDate = null;
        if ($scope.MfgDate == null || $scope.MfgDate == "") {
            mfgDate = null;
        }
        else {
            var mDate = new Date($scope.MfgDate.split("/").reverse().join("-"));
            mDate = new Date(mDate.getFullYear(), mDate.getMonth(), mDate.getDate());
            mfgDate = (mDate.getMonth() + 1) + '/' + mDate.getDate() + '/' + mDate.getFullYear();
        }
        if ($scope.ExpireDate == null || $scope.ExpireDate == "") {
            expireDate = null;
        }
        else {
            var eDate = new Date($scope.ExpireDate.split("/").reverse().join("-"));
            eDate = new Date(eDate.getFullYear(), eDate.getMonth(), eDate.getDate());
            expireDate = (eDate.getMonth() + 1) + '/' + eDate.getDate() + '/' + eDate.getFullYear();
            if (mfgDate == null) {
                toaster.warning("Please Select Manufacturing Date!");
            }
            else {
                if (mDate > eDate) {
                    toastr.warning("Manufacturing Date Cannot be Greater Than Expiry Date !");
                    return false;
                }
                var todayDate = new Date(new Date().getFullYear(), new Date().getMonth(), new Date().getDate());
                var tDate = (todayDate.getMonth() + 1) + '/' + todayDate.getDate() + '/' + todayDate.getFullYear();
                if (eDate > todayDate) {
                    toastr.warning("Expiry Date Cannot be Greater Than Present Date !");
                    return false;
                }
            }
        }

        var pDate = new Date($scope.PoDate.split("/").reverse().join("-"));
        var poDate = (pDate.getMonth() + 1) + '/' + pDate.getDate() + '/' + pDate.getFullYear();

        $scope.QALogBookEntry = {};
        $scope.QALogBookEntry.QALogBookID = $scope.uiID;
        //$scope.QALogBookEntry.LogBookNo = $scope.LogBookNo;
        $scope.QALogBookEntry.QAControlNo = $scope.uiCode;
        $scope.QALogBookEntry.ProjectNo = $scope.ProjectNo;
        $scope.QALogBookEntry.RequisitionNo = $scope.RequisitionNo;
        $scope.QALogBookEntry.RequisitionDate = requisitionDate;
        $scope.QALogBookEntry.PoNo = $scope.PoNo;
        $scope.QALogBookEntry.PoDate = poDate;
        $scope.QALogBookEntry.ItemTypeCode = $scope.ItemTypeCode;
        $scope.QALogBookEntry.ItemName = $scope.ItemName;
        $scope.QALogBookEntry.BatchNo = $scope.BatchNo;
        $scope.QALogBookEntry.MfgDate = mfgDate;
        $scope.QALogBookEntry.ExpireDate = expireDate;
        $scope.QALogBookEntry.SupplierName = $scope.SupplierName;
        $scope.QALogBookEntry.ManufacturerName = $scope.ManufacturerName;
        $scope.QALogBookEntry.ManufacturerName = $scope.ManufacturerName;
        $scope.QALogBookEntry.LocalAgentName = $scope.LocalAgentName;
        $scope.QALogBookEntry.ReceiveQty = $scope.ReceiveQty;
        $scope.QALogBookEntry.MicrobiologyStatus = $scope.MicrobiologyStatus;
        $scope.QALogBookEntry.Remarks = $scope.Remarks;
        $scope.QALogBookEntry.ActualManufacturerName = $scope.ActualManufacturerName;
        $scope.QALogBookEntry.ActualManufacturerAddress = $scope.ActualManufacturerAddress;

        $http({
            method: "post",
            url: MyApp.rootPath + "Logbook/InsertOrUpdateLogbook",
            datatype: "json",
            data: { qaLogBookEntry: $scope.QALogBookEntry, formName: $scope.FormTitle, deptName: $scope.MenuName }
        }).then(function (response) {
            if (response.data.Status == "Yes") {
                OperationMsg(response.data.Mode);
                if (response.data.Mode != "Unique") {
                    $scope.uiID = response.data.ID;
                    $scope.uiCode = response.data.Code;
                    $scope.btnSaveValue = "Update";
                }
                //$scope.uiCode = response.data.Code;

                //$scope.isDisabled = true;
            } else {
                toastr.error("Failed!");
            }
        });
    };
    $scope.Reset = function () {
        $scope.uiID = "";
        $scope.ProjectNo = "";
        $scope.GenericStrength = "";
        $scope.DosageName = "";
        $scope.RequisitionNo = "";
        $scope.RequisitionDate = "";
        $scope.PoNo = "";
        $scope.PoDate = "";
        $scope.uiCode = "";
        $scope.PoDate = "";

        $scope.ManufacturerName = "";
        $scope.SupplierName = "";
        $scope.LocalAgentName = "";
        $scope.ItemTypeCode = "";
        $scope.ItemTypeName = "";
        $scope.ItemName = "";
        $scope.Specification = "";
        //$scope.EntryDate = "";
        $scope.MfgDate = "";
        $scope.ExpireDate = "";
        $scope.BatchNo = "";
        $scope.LogBookNo = "";
        $scope.ReceiveQty = "";
        $scope.UnitMeasure = "";
        $scope.btnSaveValue = "Save";
        $scope.gridRequisitionInfoOptions.data = [];
        $scope.gridAllProjectOptions.data = [];
        $scope.gridLogbookOptions.data = [];
        $scope.gridDocOptions.data = [];
        var fileElement = angular.element('#DocFile');
        angular.element(fileElement).val(null);
        $scope.DocName = "";
        $scope.MicrobiologyStatus = "";
        $scope.Remarks = "";
        $scope.ActualManufacturerAddress = "";
        $scope.ActualManufacturerName = "";
    };

    //**************************Get Log book List************************************//
    $scope.GetLogbookList = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "Logbook/GetLogbookList"
        }).then(function (response) {
            if (response.data.length > 0) {
                $('#LogbookModal').modal('show');
                $scope.gridLogbookOptions.data = response.data;
            } else {
                toastr.warning("No Data Found!");
            }
        }, function () {
            toastr.warning("Error Occurred");
        });
    }
    var columnLogbookList = [

        { name: 'QALogBookID', displayName: "PoMstID", visible: false },
        { name: 'Department', displayName: "Department", width: "100" },
        { name: 'ProjectNo', displayName: "Project No", width: "120" },
        { name: 'PoNo', displayName: "Po No", width: "120" },
        { name: 'GenericStrength', displayName: "Generic & Strength", width: "225" },
        { name: 'DosageName', displayName: "Dosage Form", width: "225" },
        { name: 'QAControlNo', displayName: "QA Control No  ", width: "150" },
        { name: 'ItemTypeCode', displayName: "ItemTypeCode", visible: false },
        { name: 'ItemTypeName', displayName: "Item Type Name", width: "225" },
        { name: 'ItemName', displayName: "Item Name", width: "225" },
        { name: 'Specification', displayName: "Specification", width: "225" },
        { name: 'RequisitionNo', displayName: "Requisition No", width: "225" },
        { name: 'RequisitionDate', displayName: "Requisition Date", cellFilter: "FullDateTime", width: "325" },
        { name: 'PoDate', displayName: "Po Date", cellFilter: "FullDateTime", width: "325" },
        { name: 'EntryDate', displayName: "Entry Date", cellFilter: "FullDateTime", width: "325" },
        { name: 'MfgDate', displayName: "Mfg Date", cellFilter: "FullDateTime", width: "325" },
        { name: 'ExpireDate', displayName: "Expire Date", cellFilter: "FullDateTime", width: "325" },
        { name: 'LogBookNo', displayName: "Log Book No  ", width: "150" },
        { name: 'BatchNo', displayName: "Batch No", width: "150" },
        { name: 'ManufacturerName', displayName: "Manufacturer  ", width: "150" },
        { name: 'SupplierName', displayName: "Supplier Name", width: "150" },
        { name: 'LocalAgentName', displayName: "Local Agent Name", width: "150" },
        { name: 'ActualManufacturerName', displayName: "Actual Manufacturer Name", width: "150" },
        { name: 'ActualManufacturerAddress', displayName: "Actual Manufacturer Address", width: "150" },
        { name: 'ReceiveQty', displayName: "ReceiveQty  ", width: "150" },
        { name: 'MicrobiologyStatus', displayName: "Microbiology Status  ", visible: false },
        { name: 'UnitMeasure', displayName: "UnitMeasure  ", visible: false },
        { name: 'Remarks', displayName: "Remarks ", width: "150" }

    ];

    $scope.gridLogbookOptions = {
        enableFiltering: true,
        enableSorting: true,
        enableColumnResizing: true,
        paginationPageSizes: [8, 16, 24],
        paginationPageSize: 8,
        columnDefs: columnLogbookList,
        rowTemplate: rowLogbookTemplate()
    };
    function rowLogbookTemplate() {
        return '<div   ng-dblclick="grid.appScope.rowLogbookDblClickComp(row)" >' +
            '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    }
    $scope.rowLogbookDblClickComp = function (row) {
        $scope.uiID = row.entity.QALogBookID;
        $scope.ProjectNo = row.entity.ProjectNo;
        $scope.UnitMeasure = row.entity.UnitMeasure;
        $scope.GenericStrength = row.entity.GenericStrength;
        $scope.DosageName = row.entity.DosageName;
        $scope.PoNo = row.entity.PoNo;
        $scope.PoDate = $filter('FullDateTime')(row.entity.PoDate);
        $scope.RequisitionNo = row.entity.RequisitionNo;
        $scope.RequisitionDate = $filter('FullDateTime')(row.entity.RequisitionDate);
        $scope.uiCode = row.entity.QAControlNo;
        $scope.PoDate = $filter('FullDateTime')(row.entity.PoDate);

        $scope.ManufacturerName = row.entity.ManufacturerName;
        $scope.SupplierName = row.entity.SupplierName;
        $scope.LocalAgentName = row.entity.LocalAgentName;
        $scope.ItemTypeCode = row.entity.ItemTypeCode;
        $scope.ItemTypeName = row.entity.ItemTypeName;
        $scope.ItemName = row.entity.ItemName;
        $scope.Specification = row.entity.Specification;
        $scope.EntryDate = $filter('FullDateTime')(row.entity.EntryDate);
        $scope.MfgDate = $filter('FullDateTime')(row.entity.MfgDate);
        $scope.ExpireDate = $filter('FullDateTime')(row.entity.ExpireDate);
        $scope.LogBookNo = row.entity.LogBookNo;
        $scope.BatchNo = row.entity.BatchNo;
        $scope.ReceiveQty = row.entity.ReceiveQty;
        $scope.MicrobiologyStatus = row.entity.MicrobiologyStatus;
        $scope.Remarks = row.entity.Remarks;
        $scope.ActualManufacturerAddress = row.entity.ActualManufacturerAddress;
        $scope.ActualManufacturerName = row.entity.ActualManufacturerName;
        $scope.btnSaveValue = "Update";
        $scope.GetDocinfo(row.entity.QALogBookID);
        //$http({
        //    method: "POST",
        //    url: MyApp.rootPath + "Logbook/GetLogbookDtlList",
        //    datatype: "json",
        //    data: { poMstID: $scope.uiID }
        //}).then(function (response) {
        //    $scope.gridLogbookDtlOptions.data = response.data;

        //}, function () {
        //    toastr.warning("Error Occurred!");
        //});

        $('#LogbookModal').modal('hide');
    };
});