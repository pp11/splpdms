app.controller("myCtrl", function ($scope, $http, $filter) {
    $scope.EventPerm(63);
    $scope.btnSaveValue = "Save";
    $scope.isDisable = false;
    $scope.RequisitonApiExDate = $.datepicker.formatDate('dd/mm/yy', new Date());
    var index = null;
    $http({
        method: "GET",
        url: MyApp.rootPath + "UnitInfo/GetUnitInfo"
    }).then(function (response) {
        if (response.data !== "" && response.data.length > 0) {
            $scope.units = response.data;
        } else {
            //toastr.warning("No Data Found!");
        }
    }, function () {
        toastr.warning("Error Occurred");
    });
    //*****************************Showing Project Data after Double Click*******************************//

    $scope.GetProjectList = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "PurchaseReqAPI/GetProjectList"
        }).then(function (response) {
            if (response.data !== "" && response.data.length > 0) {
                $('#ProjectListModal').modal('show');
                $scope.gridProposalListOptions.data = response.data;
            } else {
                toastr.warning("No Data Found!");
            }
        }, function () {
            toastr.warning("Error Occurred");
        });
    };

    var columnProjectList = [
        { name: 'Department', displayName: "Department", width: "80" },
        { name: 'ProjectNo', displayName: "Project No", width: "250" },
        { name: 'GenericStrength', displayName: "Generic Strength", width: "400" },
        { name: 'DosageName', displayName: "Dosage Form", width: "220" },
        { name: 'CompanyCode', visible: false }
    ];

    $scope.gridProposalListOptions = {
        enableFiltering: true,
        enableSorting: true,
        //enableHorizontalScrollbar: true,
        //enableVerticalScrollbar: true,
        paginationPageSizes: [8, 16, 24],
        paginationPageSize: 8,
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
        $scope.ProjectNo = row.entity.ProjectNo;
        $scope.GenericStrength = row.entity.GenericStrength;
        $scope.DosageForm = row.entity.DosageName;
        $scope.CompanyCode = row.entity.CompanyCode;

        $('#ProjectListModal').modal('hide');
    };

    //*****************************ActiveItemTypeList*******************************//
    $http({
        method: "GET",
        url: MyApp.rootPath + "ItemType/GetItemTypeListForApiEx"
    }).then(function (response) {
        $scope.ItemType = response.data;
    }, function () {
        toastr.warning("Error Occurred!");
    });

    $scope.GetItemListByType = function () {
        $scope.frmReqInfo.ItemNameModal = undefined;
        $scope.SpecificationModal = "";
        $scope.UnitMeasureModal = "";
        $scope.QtyModal = "";
        $scope.NoOfBactchModal = "";
        $scope.QtyPerBatchModal = "";
        $scope.SapPrNoModal = "";
        $scope.SapPrDateModal = "";
        $scope.RemarksModal = "";
        $http({
            method: "POST",
            url: MyApp.rootPath + "PurchaseReqAPI/GetItemListByType",
            data: { requisitonApiExNo: $scope.RequisitonApiExNo, projectno: $scope.ProjectNo, ItemTypeCode: $scope.frmReqInfo.ItemType.ItemTypeCode }
        }).then(function (response) {
            if (response.data.length > 0) {
                $scope.frmReqInfo.ItemNameModal = undefined;
                $scope.ItemList = response.data;
            } else {
                $scope.frmReqInfo.ItemNameModal = undefined;
                $scope.ItemList = [];
                toastr.warning("No Data Found!");
            }
        }, function () {
            toastr.warning("Error Occurred");
        });
    };

    $scope.ShowDataPopUp = function () {
        $scope.frmReqInfo.ItemType = undefined;
        $scope.frmReqInfo.ItemNameModal = undefined;
        $scope.SpecificationModal = "";
        $scope.UnitMeasureModal = "";
        $scope.QtyModal = "";
        $scope.NoOfBactchModal = "";
        $scope.QtyPerBatchModal = "";
        $scope.SapPrNoModal = "";
        $scope.SapPrDateModal = "";
        $scope.RemarksModal = "";

        index = null;
        $('#RequisitionModal').modal('show');
    }

    var requisitionColumnList = [
        { name: 'RequisitonApiExDtlID', visible: false },
        { name: 'RequisitonApiExMstID', visible: false },
        { name: 'ItemTypeCode', visible: false },
        { name: 'ItemTypeName', displayName: "Type", width: "80" },
        { name: 'ItemName', displayName: "Item Name", width: "150" },
        { name: 'Specification', displayName: "Specification", width: "150" },
        { name: 'UnitMeasure', displayName: "Unit", width: "70" },
        { name: 'Qty', displayName: "Qty", width: "70" },
        { name: 'NoOfBactch', displayName: "No of Batch", width: "90" },
        { name: 'QtyPerBatch', displayName: "Qty / Batch", width: "70" },
        { name: 'SapPrNo', displayName: "SAP PR No", width: "90" },
        { name: 'SapPrDate', displayName: "SAP PR Date", width: "90" },
        { name: 'SapPrAskingDate', displayName: "Sap PR Asking Date", width: "90" },
        { name: 'MicrobiologyStatus', displayName: "Microbiology Status", width: "90" },
        { name: 'Remarks', displayName: "Remarks", width: "100" },
        { name: 'Edit Action ', displayName: "Action", enableFiltering: false, width: "100", cellTemplate: '<div style="text-align:center;position: relative;width:100%;padding:2px 2px 2px 5px;"><button class="btn btn-success btn-sm" ng-click="grid.appScope.editItemGrid(row)"><i class="fa fa-edit"></i>&nbspEdit</button></div>' },
        {
            name: 'Delete Action', displayName: "Action", enableFiltering: false, width: "100",
            cellTemplate: '<div style="text-align:center;position: relative;width:100%;padding:2px 2px 2px 5px;"><button class="btn btn-danger btn-sm" ng-click="grid.appScope.deleteItemGrid(row)"><i class="fa fa-remove"></i>&nbspDelete</button></div>'
        }
    ];

    $scope.addRowToItemGrid = function () {
        var requisitionData = $scope.gridRequisitionOptions.data;

        if (index != null) {
            $scope.gridRequisitionOptions.data.splice(index, 1);
        }
        if (requisitionData.length > 0) {
            for (var i = requisitionData.length - 1; i >= 0; i--) {
                if ((requisitionData[i].ItemTypeCode === $scope.frmReqInfo.ItemType.ItemTypeCode) && (requisitionData[i].ItemName == $scope.frmReqInfo.ItemNameModal.ItemName)) {
                    //isValid = false;
                    toastr.warning("Item can not be duplicated");
                    return false;
                }
            }
        }
        $scope.gridRequisitionOptions.data.push({
            RequisitonApiExDtlID: "",
            RequisitonApiExMstID: "",
            ItemTypeCode: $scope.frmReqInfo.ItemType.ItemTypeCode,
            ItemTypeName: $scope.frmReqInfo.ItemType.ItemTypeName,
            ItemName: $scope.frmReqInfo.ItemNameModal.ItemName,
            Specification: $scope.SpecificationModal,
            UnitMeasure: $scope.UnitMeasureModal,
            Qty: $scope.QtyModal,
            NoOfBactch: $scope.NoOfBactchModal,
            QtyPerBatch: $scope.QtyPerBatchModal,
            SapPrNo: $scope.SapPrNoModal,
            SapPrDate: $scope.SapPrDateModal,
            SapPrAskingDate: $scope.SapPrAskingDateModal,
            MicrobiologyStatus: $scope.MicrobiologyStatusModal,
            Remarks: $scope.RemarksModal
        });

        $scope.frmReqInfo.ItemType = undefined;
        $scope.frmReqInfo.ItemNameModal = undefined;
        $scope.SpecificationModal = "";
        $scope.UnitMeasureModal = "";
        $scope.QtyModal = "";
        $scope.NoOfBactchModal = "";
        $scope.QtyPerBatchModal = "";
        $scope.SapPrNoModal = "";
        $scope.SapPrDateModal = "";
        $scope.SapPrAskingDateModal = "";
        $scope.MicrobiologyStatusModal = "Yes";
        $scope.RemarksModal = "";

        index = null;
        $('#RequisitionModal').modal('hide');
    };

    $scope.gridRequisitionOptions = {
        enableFiltering: true,
        enableSorting: true,
        //enableHorizontalScrollbar: true,
        //enableVerticalScrollbar: true,
        enableColumnResizing: true,
        paginationPageSizes: [8, 16, 24],
        paginationPageSize: 8,
        columnDefs: requisitionColumnList
    };

    $scope.editItemGrid = function (row) {
        $('#RequisitionModal').modal('show');

        $scope.frmReqInfo.ItemType = row.entity;
        $scope.frmReqInfo.ItemNameModal = row.entity;

        $scope.SpecificationModal = row.entity.Specification;
        $scope.UnitMeasureModal = row.entity.UnitMeasure;
        $scope.QtyModal = row.entity.Qty;
        $scope.NoOfBactchModal = row.entity.NoOfBactch;
        $scope.QtyPerBatchModal = row.entity.QtyPerBatch;
        $scope.SapPrNoModal = row.entity.SapPrNo;
        $scope.SapPrDateModal = row.entity.SapPrDate;
        $scope.SapPrAskingDateModal = row.entity.SapPrAskingDate;
        $scope.MicrobiologyStatusModal = row.entity.MicrobiologyStatus;
        $scope.RemarksModal = row.entity.Remarks;

        index = $scope.gridRequisitionOptions.data.indexOf(row.entity);
    };

    $scope.deleteItemGrid = function (row) {
        index = $scope.gridRequisitionOptions.data.indexOf(row.entity);
        $scope.gridRequisitionOptions.data.splice(index, 1);
    };

    //************** Save Data***********************

    $scope.SaveData = function () {
        if ($scope.gridRequisitionOptions.data.length > 0) {
            $scope.RequisitionApiExMst = {};
            $scope.RequisitionApiExMst.RequisitonApiExMstID = $scope.uiID;
            $scope.RequisitionApiExMst.RequisitonApiExNo = $scope.RequisitonApiExNo;
            $scope.RequisitionApiExMst.ProjectNo = $scope.ProjectNo;
            $scope.RequisitionApiExMst.Remarks = $scope.Remarks;
            $scope.RequisitionApiExMst.CompanyCode = $scope.CompanyCode;

            var RequisitionApiExDtl = $scope.gridRequisitionOptions.data;

            $http({
                method: "post",
                url: MyApp.rootPath + "PurchaseReqAPI/SaveRequsition",
                datatype: "json",
                data: { mst: $scope.RequisitionApiExMst, dtls: RequisitionApiExDtl, formName: $scope.FormTitle, deptName: $scope.MenuName }
            }).then(function (response) {
                if (response.data.Status === "Yes") {
                    OperationMsg(response.data.Mode);
                    $scope.uiID = response.data.ID;
                    $scope.RequisitonApiExNo = response.data.Code;
                    $scope.btnSaveValue = "Update";
                    $scope.isDisabled = true;
                } else {
                    toastr.error("Failed!");
                }
            });
        }
        else {
            toastr.error("Item Details is required");
        }
    };

    $scope.Reset = function () {
        $scope.uiID = "";
        $scope.RequisitonApiExNo = "";
        $scope.ProjectNo = "";
        $scope.DosageForm = "";
        $scope.CompanyCode = "";
        $scope.GenericStrength = "";
        $scope.Remarks = "";
        $scope.btnSaveValue = "Save";
        $scope.isDisable = false;
        $scope.gridRequisitionOptions.data = [];
    }

    //*****************************Showing data From Search Button Click*******************************//

    $scope.GetRequisitionList = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "PurchaseReqAPI/GetRequisitionList"
        }).then(function (response) {
            if (response.data !== "" && response.data.length > 0) {
                $('#RequisitionListModal').modal('show');
                $scope.gridRequisitionListOptions.data = response.data;
            } else {
                toastr.warning("No Data Found!");
            }
        }, function () {
            toastr.warning("Error Occurred");
        });
    };

    var columnReqList = [
        { name: 'Department', displayName: "Department", width: "80" },
        { name: 'RequisitonApiExMstID', visible: false },
        { name: 'ProjectNo', displayName: "Project No", width: "100" },
        { name: 'RequisitonApiExNo', displayName: "Requisition No", width: "150" },
        { name: 'RequisitonApiExDate', displayName: "Date", cellFilter: "FullDateTime", width: "120" },
        { name: 'GenericStrength', displayName: "Generic Strength", width: "250" },
        { name: 'DosageName', displayName: "Dosage Form", width: "110" },
        { name: 'DepartmentName', displayName: "Department", width: "150" },
        { name: 'RequisitionFinalizeMstID', visible: false },
        { name: 'Remarks', displayName: "Remarks", visible: false },
        { name: 'CompanyCode', displayName: "Remarks", visible: false }
    ];

    $scope.gridRequisitionListOptions = {
        enableFiltering: true,
        enableSorting: true,
        //enableHorizontalScrollbar: true,
        //enableVerticalScrollbar: true,
        paginationPageSizes: [8, 16, 24],
        paginationPageSize: 8,
        enableColumnResizing: true,
        columnDefs: columnReqList,
        rowTemplate: rowTemplateSearch()
    };

    function rowTemplateSearch() {
        return '<div ng-class="{ \'grey\':row.entity.ApprovedStatus!=undefiened }" ng-dblclick="grid.appScope.rowDblClickCompSearch(row)" >' +
            '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    }

    $scope.rowDblClickCompSearch = function (row) {
        $scope.Reset();
        $scope.btnSaveValue = "Update";

        $scope.uiID = row.entity.RequisitonApiExMstID;
        $scope.ProjectNo = row.entity.ProjectNo;
        $scope.GenericStrength = row.entity.GenericStrength;
        $scope.DosageForm = row.entity.DosageName;
        $scope.Remarks = row.entity.Remarks;

        $scope.RequisitonApiExNo = row.entity.RequisitonApiExNo;
        $scope.CompanyCode = row.entity.CompanyCode;
        $scope.RequisitonApiExDate = $filter('FullDateTime')(row.entity.RequisitonApiExDate);
        $scope.GetDocinfo($scope.uiID);
        $scope.GetRequisitionDtlList();
        if (row.entity.RequisitionFinalizeMstID === "" || row.entity.RequisitionFinalizeMstID === undefined || row.entity.RequisitionFinalizeMstID === null) {
            $scope.isDisable = false;
            $scope.btnSaveValue = "Update";
        } else {
            $scope.isDisable = true;
            $scope.btnSaveValue = "Save";
        }
        $('#RequisitionListModal').modal('hide');
    };

    $scope.GetRequisitionDtlList = function () {
        $http({
            method: "POST",
            url: MyApp.rootPath + "PurchaseReqAPI/GetRequisitionDtlList",
            data: { mstId: $scope.uiID }
        }).then(function (response) {
            if (response.data !== "" && response.data.length > 0) {
                $scope.gridRequisitionOptions.data = response.data;
            } else {
                toastr.warning("No Data Found!");
            }
        }, function () {
            toastr.warning("Error Occurred");
        });
    };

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
            var FolderName = 'PreformulationStudy';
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
    $scope.UploadDocument = function (FolderName, ProposalNoTxtFldId) {
        var trackNo = '';
        if ($scope.uiID == undefined || $scope.uiID == "") {
            toastr.warning("Upload File: No Saved Data Found!");
            return false;
        } else {
            trackNo = $scope.uiID;
        }
        var proposalNo = $("#" + ProposalNoTxtFldId).val();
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
                    url: MyApp.rootPath + 'Home/UploadManager?FolderName=' + FolderName + '&PrNo=' + proposalNo + '&DocName=' + DocName + '&TrackNo=' + trackNo,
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
            params: { PrNo: $scope.ProjectNo, FormName: "frmPurchaseReqAPI", TrackNo: TrackNo }
        }).then(function (response) {
            if (response.data.length > 0) {
                //$('#TSDProjectWiseVendorInfoModal').modal('show');
                $scope.gridDocOptions.data = response.data;
            }
        }, function () {
            toastr.warning("Error Occurred");
        });
    }
});