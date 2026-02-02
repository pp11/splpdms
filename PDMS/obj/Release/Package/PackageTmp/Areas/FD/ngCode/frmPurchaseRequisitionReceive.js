app.controller("PurchaseRequisitionReceiveCtrl", function ($scope, $http, $filter) {
    $scope.EventPerm(80);
    $scope.btnSaveValue = "Save";

    $scope.PoDate = $.datepicker.formatDate('dd/mm/yy', new Date());

    var index = "";

    $scope.GetProjectList = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "PurchaseRequisitionReceive/GetProjectListForPurchaseRequisitionReceive"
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

    $scope.GetPurchaseRequisitionReceiveList = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "PurchaseRequisitionReceive/GetPurchaseRequisitionReceiveList"
        }).then(function (response) {
            if (response.data.length > 0) {
                $('#PurchaseRequisitionReceiveModal').modal('show');
                $scope.gridPurchaseRequisitionReceiveOptions.data = response.data;
            } else {
                toastr.warning("No Data Found!");
            }
        }, function () {
            toastr.warning("Error Occurred");
        });
    }

    var columnPurchaseRequisitionReceiveList = [

        { name: 'PoMstID', displayName: "PoMstID", visible: false },
        { name: 'ProjectNo', displayName: "Project No", width: "225" },
        { name: 'GenericStrength', displayName: "Generic & Strength", width: "225" },
        { name: 'DosageName', displayName: "Dosage Form", width: "225" },
        { name: 'RequisitionNo', displayName: "Requisition No", width: "225" },
        { name: 'FinalizeNo', displayName: "Finalize No", width: "225" },
        { name: 'FinalizeDate', displayName: "Finalize Date", cellFilter: "FullDateTime", width: "325" },
        { name: 'PoNo', displayName: "Po No", width: "225" },
        { name: 'PoDate', displayName: "Po Date", cellFilter: "FullDateTime", width: "325" },
        { name: 'RequisitionDate', displayName: "Requisition Date", cellFilter: "FullDateTime", width: "325" },
        { name: 'ManufacturerName', displayName: "Manufacturer  ", width: "150" },
        { name: 'SupplierName', displayName: "Supplier Name", width: "150" },
        { name: 'LocalAgentName', displayName: "Local Agent Name", width: "150" },
        { name: 'CountryOfOrigin', displayName: "Country Of Origin ", width: "150" },
        { name: 'ProcurementType', displayName: "ProcurementType  ", width: "150" },
        { name: 'SCMShareDate', displayName: "SCM Share Date  ", cellFilter: "FullDateTime", width: "150" },
        { name: 'PaymentMode', displayName: "Payment Mode ", width: "150" },
        { name: 'Remarks', displayName: "Remarks ", width: "150" }

    ];

    $scope.gridPurchaseRequisitionReceiveOptions = {
        enableFiltering: true,
        enableSorting: true,
        enableColumnResizing: true,
        paginationPageSizes: [8, 16, 24],
        paginationPageSize: 8,
        columnDefs: columnPurchaseRequisitionReceiveList,
        rowTemplate: rowPurchaseRequisitionReceiveTemplate()
    };
    function rowPurchaseRequisitionReceiveTemplate() {
        return '<div   ng-dblclick="grid.appScope.rowPurchaseRequisitionReceiveDblClickComp(row)" >' +
            '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    }
    $scope.rowPurchaseRequisitionReceiveDblClickComp = function (row) {
        $scope.uiID = row.entity.PoMstID;
        $scope.ProjectNo = row.entity.ProjectNo;
        $scope.GenericStrength = row.entity.GenericStrength;
        $scope.DosageName = row.entity.DosageName;
        $scope.FinalizeNo = row.entity.FinalizeNo;
        $scope.FinalizeDate = $filter('FullDateTime')(row.entity.FinalizeDate);
        $scope.uiCode = row.entity.PoNo;
        $scope.PoDate = $filter('FullDateTime')(row.entity.PoDate);
        $scope.RequisitionNo = row.entity.RequisitionNo;
        $scope.RequisitionDate = $filter('FullDateTime')(row.entity.RequisitionDate);
        $scope.DepartmentName = row.entity.DepartmentName;
        $scope.ManufacturerName = row.entity.ManufacturerName;
        $scope.SupplierName = row.entity.SupplierName;
        $scope.LocalAgentName = row.entity.LocalAgentName;
        $scope.SCMShareDate = $filter('FullDateTime')(row.entity.SCMShareDate);
        $scope.ProcurementType = row.entity.ProcurementType;
        $scope.CountryOfOrigin = row.entity.CountryOfOrigin;
        $scope.PaymentMode = row.entity.PaymentMode;
        $scope.Remarks = row.entity.Remarks;

        $http({
            method: "POST",
            url: MyApp.rootPath + "PurchaseRequisitionReceive/GetPurchaseRequisitionReceiveDtlList",
            datatype: "json",
            data: { poMstID: $scope.uiID }
        }).then(function (response) {
            $scope.gridPurchaseRequisitionReceiveDtlOptions.data = response.data;
        }, function () {
            toastr.warning("Error Occurred!");
        });

        $('#PurchaseRequisitionReceiveModal').modal('hide');
    };

    var columnAllProjectList = [

        { name: 'ProjectNo', displayName: "Project No", width: "120" },
        { name: 'GenericStrength', displayName: "Generic & Strength", width: "250" },
        { name: 'DosageName', displayName: "Dosage Form", width: "200" },
        { name: 'RequisitionNo', displayName: "Requisition No", width: "225" },
        { name: 'RequisitionDate', displayName: "Requisition Date", cellFilter: "FullDateTime", width: "225" }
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
        //$scope.Reset();

        $scope.ProjectNo = row.entity.ProjectNo;
        $scope.GenericStrength = row.entity.GenericStrength;
        $scope.DosageName = row.entity.DosageName;
        $scope.RequisitionNo = row.entity.RequisitionNo;
        $scope.RequisitionDate = $filter('FullDateTime')(row.entity.RequisitionDate);

        $http({
            method: "POST",
            url: MyApp.rootPath + "PurchaseRequisitionReceive/GetPOInfoByRequisitionNo",
            datatype: "json",
            data: { RequisitionNo: $scope.RequisitionNo }
        }).then(function (response) {
            //$('#RequisitionInfoModal').modal('show');
            $scope.gridPurchaseRequisitionReceiveDtlOptions.data = response.data;
            //$scope.FinalizeNoPlaceholder = "Please Double Click Here";
            // $scope.FinalizeNoClass = "form-white clickable";
        }, function () {
            toastr.warning("Error Occurred!");
        });

        $('#AllProjectModal').modal('hide');
    };

    $scope.GetItemInfo = function () {
        $scope.ItemName = $scope.frmPurchaseRequisitionReceive.ItemType.ItemName;
        $scope.Specification = $scope.frmPurchaseRequisitionReceive.ItemType.Specification;
        $scope.MOQ = $scope.frmPurchaseRequisitionReceive.ItemType.MOQ;
        $scope.dptShortName = $scope.frmPurchaseRequisitionReceive.ItemType.DptShortName;
        $scope.Qty = $scope.frmPurchaseRequisitionReceive.ItemType.Qty;
        $http({
            method: "POST",
            url: MyApp.rootPath + "PurchaseRequisitionReceive/GetQuotationDtlInfoByQuotationMstID",
            datatype: "json",
            data: { QuotationMstID: $scope.frmPurchaseRequisitionReceive.ItemType.QuotationMstID }
        }).then(function (response) {
            if (response.data.length > 0) {
                $scope.gridPurchaseRequisitionReceiveDtlOptions.data = response.data;
            } else {
                toastr.warning("No Data Found!");
            }
        }, function () {
            toastr.warning("Error Occurred!");
        });
    }

    var columnPurchaseRequisitionReceiveDtlInfo = [

        { name: 'ItemTypeCode', displayName: "ItemTypeCode ", visible: false },
        { name: 'ItemTypeName', displayName: " Item Type", width: "150" },
        { name: 'ItemName', displayName: "Item Name ", width: "150" },
        //{ name: 'ItemDetails', displayName: "Item Details ", width: "150" },
        { name: 'Specification', displayName: "Specification ", width: "150" },
        { name: 'UnitMeasure', displayName: "Unit", width: "70" },
        { name: 'Qty', displayName: "Qty", width: "70" },
        { name: 'UnitPrice', displayName: "Price", width: "80" },
        { name: 'MOQ', displayName: "MOQ", width: "70" },
        { name: 'QAControlNo', displayName: "QA Control No", width: "70" },

        { name: 'NoOfBatch', displayName: "No. Of Batch", width: "100" },
        { name: 'QtyPerBatch', displayName: "Qty Per Batch", width: "100" },
        //{ name: 'UnitPrice', displayName: "UnitPrice", width: "100" },

        { name: 'TentativeDeliveryDate', displayName: "Tentative Delivery Date", width: "100" },
        { name: 'SapPrNo', displayName: "Sap Pr No", width: "100" },
        { name: 'SapPrDate', displayName: "Sap Pr Date", width: "100" },
        { name: 'SapPoNo', displayName: "Sap Po No", width: "100" },
        { name: 'SapPoDate', displayName: "Sap Po Date", width: "100" },
        { name: 'Remarks', displayName: "Remarks", width: "100" },
        {
            name: 'Action ', enableFiltering: false, enableSorting: false, width: "100",
            cellTemplate: '<div style="text-align:center;position: relative;width:100%;padding:2px 2px 2px 6px;"><button  class="btn btn-success btn-sm" ng-click="grid.appScope.editgridPurchaseRequisitionReceiveDtlOptionsRow(row)"><i class="fa fa-edit"></i>&nbspEdit</button></div>'
        },
        {
            name: 'Action', enableFiltering: false, enableSorting: false, width: "100",
            cellTemplate: '<div style="text-align:center;position: relative;width:100%;padding:2px 2px 2px 6px;"><button  class="btn btn-danger btn-sm" ng-click="grid.appScope.deletegridPurchaseRequisitionReceiveDtlOptionsRow(row)"><i class="fa fa-remove"></i>&nbspRemove</button></div>'
        }
    ];
    $scope.gridPurchaseRequisitionReceiveDtlOptions = {
        enableFiltering: true,
        enableCellEditing: false,
        enableSorting: true,
        enableColumnResizing: true,
        paginationPageSizes: [8, 16, 24],
        paginationPageSize: 8,
        columnDefs: columnPurchaseRequisitionReceiveDtlInfo
    };
    $scope.addItemgridPurchaseRequisitionReceiveDtlOptions = function () {
        if (index != null) {
            $scope.gridPurchaseRequisitionReceiveDtlOptions.data.splice(index, 1);
        }
        $scope.gridPurchaseRequisitionReceiveDtlOptions.data.push({
            ItemTypeCode: $scope.ItemTypeCodeModal, ItemName: $scope.ItemNameModal,
            ItemTypeName: $scope.ItemTypeNameModal, Specificaton: $scope.SpecificationModal,
            UnitMeasure: $scope.UnitMeasureModal, Qty: $scope.QtyModal, UnitPrice: $scope.PriceModal,
            MOQ: $scope.MOQModal, NoOfBatch: $scope.NoOfBatchModal,
            QtyPerBatch: $scope.QtyPerBatchModal, SapPrNo: $scope.SapPrNoModal,
            SapPrDate: $scope.SapPrDateModal, SapPoNo: $scope.SapPoNoModal,
            SapPoDate: $scope.SapPoDateModal, TentativeDeliveryDate: $scope.TentativeDeliveryDateModal,
            Remarks: $scope.RemarksModal
        });
        $scope.ItemTypeCodeModalModal = "";
        $scope.ItemTypeNameModal = "";
        $scope.ItemNameModal = "";
        $scope.SpecificationModal = "";
        $scope.UnitMeasureModal = "";
        $scope.QtyModal = "";
        $scope.PriceModal = "";
        $scope.MOQModal = "";
        $scope.NoOfBatchModal = "";
        $scope.QtyPerBatchModal = "";
        $scope.TentativeDeliveryDateModal = "";
        $scope.SapPrNoModal = "";
        $scope.SapPrDateModal = "";
        $scope.SapPoNoModal = "";
        $scope.SapPoDateModal = "";
        $scope.RemarksModal = "";
        index = null;
        $('#PRDetailsModal').modal('hide');
    };
    $scope.editgridPurchaseRequisitionReceiveDtlOptionsRow = function (row) {
        $('#PRDetailsModal').modal('show');
        $scope.ItemTypeCodeModal = row.entity.ItemTypeCode;
        $scope.ItemTypeNameModal = row.entity.ItemTypeName;
        $scope.ItemNameModal = row.entity.ItemName;
        $scope.SpecificationModal = row.entity.Specificaton;
        $scope.UnitMeasureModal = row.entity.UnitMeasure;
        $scope.QtyModal = row.entity.Qty;
        $scope.PriceModal = row.entity.UnitPrice;
        $scope.MOQModal = row.entity.MOQ;
        $scope.NoOfBatchModal = row.entity.NoOfBatch;
        $scope.QtyPerBatchModal = row.entity.QtyPerBatch;
        $scope.TentativeDeliveryDateModal = row.entity.TentativeDeliveryDate;
        $scope.SapPrNoModal = row.entity.SapPrNo;
        $scope.SapPrDateModal = row.entity.SapPrDate;
        $scope.SapPoNoModal = row.entity.SapPoNo;
        $scope.SapPoDateModal = row.entity.SapPoDate;
        $scope.RemarksModal = row.entity.Remarks;

        index = $scope.gridPurchaseRequisitionReceiveDtlOptions.data.indexOf(row.entity);
    };
    $scope.deletegridPurchaseRequisitionReceiveDtlOptionsRow = function (row) {
        index = $scope.gridPurchaseRequisitionReceiveDtlOptions.data.indexOf(row.entity);
        $scope.gridPurchaseRequisitionReceiveDtlOptions.data.splice(index, 1);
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
            params: { PrNo: $scope.ProjectNo, FormName: "frmPurchaseRequisitionReceive", TrackNo: TrackNo }
        }).then(function (response) {
            if (response.data.length > 0) {
                $scope.gridDocOptions.data = response.data;
            }
        }, function () {
            toastr.warning("Error Occurred");
        });
    }

    $scope.SaveData = function () {
        //alert($scope.EndDate);
        var rDate = new Date($scope.RequisitionDate.split("/").reverse().join("-"));
        var requisitionDate = (rDate.getMonth() + 1) + '/' + rDate.getDate() + '/' + rDate.getFullYear();
        var fDate = new Date($scope.FinalizeDate.split("/").reverse().join("-"));
        var finalizeDate = (fDate.getMonth() + 1) + '/' + fDate.getDate() + '/' + fDate.getFullYear();
        var sDate = new Date($scope.SCMShareDate.split("/").reverse().join("-"));
        var scmShareDate = (sDate.getMonth() + 1) + '/' + sDate.getDate() + '/' + sDate.getFullYear();
        //var pDate = new Date($scope.PoDate.split("/").reverse().join("-"));
        //var poDate = (pDate.getMonth() + 1) + '/' + pDate.getDate() + '/' + pDate.getFullYear();

        $scope.PoMst = {};
        $scope.PoMst.PoMstID = $scope.uiID;
        $scope.PoMst.PoNo = $scope.uiCode;
        // $scope.PoMst.PoDate = poDate;
        $scope.PoMst.RequisitionNo = $scope.RequisitionNo;

        $scope.PoMst.RequisitionDate = requisitionDate;
        $scope.PoMst.SCMShareDate = scmShareDate;
        $scope.PoMst.ProjectNo = $scope.ProjectNo;

        $scope.PoMst.FinalizeNo = $scope.FinalizeNo;
        $scope.PoMst.FinalizeDate = finalizeDate;
        // $scope.PoMst.ItemTypeCode = $scope.frmPurchaseRequisitionReceive.ItemType.ItemTypeCode;
        $scope.PoMst.SupplierName = $scope.SupplierName;
        $scope.PoMst.ManufacturerName = $scope.ManufacturerName;
        $scope.PoMst.ManufacturerName = $scope.ManufacturerName;
        $scope.PoMst.LocalAgentName = $scope.LocalAgentName;
        $scope.PoMst.CountryOfOrigin = $scope.CountryOfOrigin;
        $scope.PoMst.ProcurementType = $scope.ProcurementType;
        $scope.PoMst.PaymentMode = $scope.PaymentMode;
        $scope.PoMst.Qty = $scope.Qty;
        $scope.PoMst.Remarks = $scope.Remarks;

        var gridPurchaseRequisitionReceiveDtlOptionsValue = $scope.gridPurchaseRequisitionReceiveDtlOptions.data;

        if (gridPurchaseRequisitionReceiveDtlOptionsValue.length < 0) {
            //for (var i = gridPurchaseRequisitionReceiveDtlOptionsValue.length - 1; i >= 0; i--) {
            // if (gridPurchaseRequisitionReceiveDtlOptionsValue[i].AdlStatus === "" && gridPurchaseRequisitionReceiveDtlOptionsValue[i].AdlComments === "" && gridPurchaseRequisitionReceiveDtlOptionsValue[i].TsdStatus === "" && gridPurchaseRequisitionReceiveDtlOptionsValue[i].TsdComments === "") {
            //isValid = false;
            toastr.warning("Enter your value according to the field!");
            return false;
            //}
        }
        //} else {
        //   toastr.warning("Enter your value according to the field!");
        //  return false;
        //}
        $http({
            method: "post",
            url: MyApp.rootPath + "PurchaseRequisitionReceive/InsertOrUpdatePurchaseRequisitionReceive",
            datatype: "json",
            data: { poMst: $scope.PoMst, poDtlDb: gridPurchaseRequisitionReceiveDtlOptionsValue }
        }).then(function (response) {
            if (response.data.Status == "Yes") {
                OperationMsg(response.data.Mode);
                //$scope.uiCode = response.data.Code;
                $scope.uiID = response.data.ID;
                $scope.uiCode = response.data.Code;
                $scope.btnSaveValue = "Update";
                //$scope.isDisabled = true;
            } else {
                toastr.error("Failed!");
            }
        });
    };
    $scope.Reset = function () {
        $scope.RequisitionNoPlaceholder = "";
        $scope.RequisitionNoClass = "";
        $scope.btnSaveValue = "Save";
        $scope.uiID = "";
        //$scope.uiCode = "";
        $scope.uiID = "";
        $scope.ProjectNo = "";
        $scope.GenericStrength = "";
        $scope.DosageName = "";
        $scope.FinalizeNo = "";
        $scope.FinalizeDate = "";
        $scope.uiCode = "";
        $scope.PoDate = "";
        $scope.RequisitionNo = "";
        $scope.RequisitionDate = "";
        $scope.DepartmentName = "";
        $scope.ManufacturerName = "";
        $scope.SupplierName = "";
        $scope.LocalAgentName = "";
        $scope.SCMShareDate = "";
        $scope.ProcurementType = "";
        $scope.CountryOfOrigin = "";
        $scope.PaymentMode = "";
        $scope.Remarks = "";

        $scope.gridPurchaseRequisitionReceiveDtlOptions.data = [];
        //$scope.gridRequisitionInfoOptions.data = [];
        $scope.gridAllProjectOptions.data = [];
        $scope.gridPurchaseRequisitionReceiveOptions.data = [];
        // $scope.GetDocinfo.data = [];
    };
});