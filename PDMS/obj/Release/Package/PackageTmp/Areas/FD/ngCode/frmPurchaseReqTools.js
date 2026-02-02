app.controller("myCtrl", function ($scope, $http, $filter) {
    $scope.EventPerm(8);
    $scope.btnSaveValue = "Save";
    $scope.isDisable = false;

    $scope.RequisitonToolsDate = $.datepicker.formatDate('dd/mm/yy', new Date());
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
            url: MyApp.rootPath + "PurchaseReqTools/GetProjectList"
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
        url: MyApp.rootPath + "ItemType/GetItemTypeListForTools"
    }).then(function (response) {
        $scope.ItemType = response.data;
    }, function () {
        toastr.warning("Error Occurred!");
    });

    var requisitionColumnList = [
        { name: 'RequisitionToolsDtlID', visible: false },
        { name: 'RequisitionToolsMstID', visible: false },
        { name: 'RequisitonToolsDtlCode', visible: false },
        { name: 'ItemTypeCode', visible: false },
        { name: 'ItemTypeName', displayName: "Type", width: "80" },
        { name: 'ItemName', displayName: "Item Name", width: "150" },
        { name: 'Specification', displayName: "Specification", width: "150" },
        { name: 'UnitMeasure', displayName: "Unit", width: "70" },
        { name: 'Qty', displayName: "Qty", width: "70" },
        { name: 'SapPrNo', displayName: "SAP PR No", width: "90" },
        { name: 'SapPrDate', displayName: "SAP PR Date", width: "90" },
        { name: 'UrsStatus', displayName: "URS Status", width: "80" },
        { name: 'UrsApprovedDate', displayName: "URS Approval Date", width: "100" },
        { name: 'Remarks', displayName: "Remarks", width: "100" },
        { name: 'Edit Action ', displayName: "Action", enableFiltering: false, width: "100", cellTemplate: '<div style="text-align:center;position: relative;width:100%;padding:2px 2px 2px 5px;"><button class="btn btn-success btn-sm" ng-click="grid.appScope.editItemGrid(row)"><i class="fa fa-edit"></i>&nbspEdit</button></div>' },
        {
            name: 'Delete Action', displayName: "Action", enableFiltering: false, width: "100", cellTemplate: '<div style="text-align:center;position: relative;width:100%;padding:2px 2px 2px 5px;"><button class="btn btn-danger btn-sm" ng-click="grid.appScope.deleteItemGrid(row)"><i class="fa fa-remove"></i>&nbspDelete</button></div>'
        }
    ];

    $scope.GetItemList = function () {
        $scope.ItemNameModal = "";
        $scope.SpecificationModal = "";
        $scope.UnitMeasureModal = "";
        $scope.QtyModal = "";
        $scope.UrsStatusModal = "";
        $scope.UrsApprovedDateModal = "";
        $scope.SapPrNoModal = "";
        $scope.SapPrDateModal = "";
        $scope.RemarksModal = "";
    }
    $scope.ShowDataPopUp = function () {
        $scope.frmReqInfo.ItemType = undefined;
        $scope.ItemNameModal = "";
        $scope.SpecificationModal = "";
        $scope.UnitMeasureModal = "";
        $scope.QtyModal = "";
        $scope.UrsStatusModal = "";
        $scope.UrsApprovedDateModal = "";
        $scope.SapPrNoModal = "";
        $scope.SapPrDateModal = "";
        $scope.RemarksModal = "";

        index = null;
        $('#RequisitionModal').modal('show');
    }

    $scope.addRowToItemGrid = function () {
        if (index != null) {
            $scope.gridRequisitionOptions.data.splice(index, 1);
        }
        $scope.gridRequisitionOptions.data.push({
            RequisitionToolsDtlID: "",
            RequisitionToolsMstID: "",
            RequisitonToolsDtlCode: "",
            ItemTypeCode: $scope.frmReqInfo.ItemType.ItemTypeCode,
            ItemTypeName: $scope.frmReqInfo.ItemType.ItemTypeName,
            ItemName: $scope.ItemNameModal,
            Specification: $scope.SpecificationModal,
            UnitMeasure: $scope.UnitMeasureModal,
            Qty: $scope.QtyModal,
            UrsStatus: $scope.UrsStatusModal,
            UrsApprovedDate: $scope.UrsApprovedDateModal,
            SapPrNo: $scope.SapPrNoModal,
            SapPrDate: $scope.SapPrDateModal,
            Remarks: $scope.RemarksModal
        });

        $scope.frmReqInfo.ItemType = undefined;
        $scope.ItemNameModal = "";
        $scope.SpecificationModal = "";
        $scope.UnitMeasureModal = "";
        $scope.QtyModal = "";
        $scope.UrsStatusModal = "";
        $scope.UrsApprovedDateModal = "";
        $scope.SapPrNoModal = "";
        $scope.SapPrDateModal = "";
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
        columnDefs: requisitionColumnList,
        rowTemplate: rowTemplateDoc()
    };

    function rowTemplateDoc() {
        return '<div ng-dblclick="grid.appScope.rowDblClickCompDoc(row)" >' +
            '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    }

    $scope.rowDblClickCompDoc = function (row) {
        $scope.frmPurchaseReqTools.ItemDetails = row.entity;
        $scope.GetDocinfo(row.entity.RequisitonToolsDtlCode);
    };

    $scope.editItemGrid = function (row) {
        $('#RequisitionModal').modal('show');

        $scope.frmReqInfo.ItemType = row.entity;
        $scope.ItemNameModal = row.entity.ItemName;

        $scope.SpecificationModal = row.entity.Specification;
        $scope.UnitMeasureModal = row.entity.UnitMeasure;
        $scope.QtyModal = row.entity.Qty;
        $scope.UrsStatusModal = row.entity.UrsStatus;
        $scope.UrsApprovedDateModal = row.entity.UrsApprovedDate;
        $scope.SapPrNoModal = row.entity.SapPrNo;
        $scope.SapPrDateModal = row.entity.SapPrDate;
        $scope.RemarksModal = row.entity.Remarks;

        index = $scope.gridRequisitionOptions.data.indexOf(row.entity);
    };

    $scope.deleteItemGrid = function (row) {
        index = $scope.gridRequisitionOptions.data.indexOf(row.entity);
        $scope.gridRequisitionOptions.data.splice(index, 1);
    };

    //******** Save Data***********************

    $scope.SaveData = function () {
        if ($scope.gridRequisitionOptions.data.length > 0) {
            $scope.RequisitionToolsMst = {};
            $scope.RequisitionToolsMst.RequisitionToolsMstID = $scope.uiID;
            $scope.RequisitionToolsMst.RequisitionToolsNo = $scope.RequisitonToolsNo;
            $scope.RequisitionToolsMst.ProjectNo = $scope.ProjectNo;
            $scope.RequisitionToolsMst.Remarks = $scope.Remarks;
            $scope.RequisitionToolsMst.CompanyCode = $scope.CompanyCode;

            var RequisitionToolsDtl = $scope.gridRequisitionOptions.data;

            $http({
                method: "post",
                url: MyApp.rootPath + "PurchaseReqTools/SaveRequsition",
                datatype: "json",
                data: { mst: $scope.RequisitionToolsMst, dtls: RequisitionToolsDtl, formName: $scope.FormTitle, deptName: $scope.MenuName }
            }).then(function (response) {
                if (response.data.Status === "Yes") {
                    OperationMsg(response.data.Mode);
                    //$scope.uiCode = response.data.Code;
                    $scope.uiID = response.data.ID;
                    $scope.RequisitonToolsNo = response.data.Code;
                    $scope.btnSaveValue = "Update";
                    $scope.isDisabled = true;

                    $scope.GetRequisitionDtlList();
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
        $scope.RequisitonToolsNo = "";
        $scope.ProjectNo = "";
        $scope.DosageForm = "";
        $scope.CompanyCode = "";
        $scope.GenericStrength = "";
        $scope.Remarks = "";
        $scope.isDisable = false;
        $scope.btnSaveValue = "Save";
        $scope.gridRequisitionOptions.data = [];

        $scope.ItemDetails = [];
        $scope.DocName = [];
        $scope.frmPurchaseReqTools.ItemDetails = undefined;
        $scope.gridDocOptions.data = [];
        var fileElement = angular.element('#DocFile');
        angular.element(fileElement).val(null);
        $scope.DocName = "";
    }

    //*****************************Showing data From Search Button Click*******************************//

    $scope.GetRequisitionList = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "PurchaseReqTools/GetRequisitionList"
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
        { name: 'RequisitionToolsMstID', visible: false },
        { name: 'ProjectNo', displayName: "Project No", width: "100" },
        { name: 'RequisitionToolsNo', displayName: "Requisition No", width: "150" },
        { name: 'RequisitionToolsDate', displayName: "Date", cellFilter: "FullDateTime", width: "120" },
        { name: 'GenericStrength', displayName: "Generic Strength", width: "250" },
        { name: 'DosageName', displayName: "Dosage Form", width: "110" },
        { name: 'DepartmentName', displayName: "Department", width: "150" },
        { name: 'Remarks', displayName: "Remarks", visible: false },
        { name: 'RequisitionFinalizeMstID', displayName: "RequisitionFinalizeMstID", visible: false }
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

        $scope.uiID = row.entity.RequisitionToolsMstID;
        $scope.ProjectNo = row.entity.ProjectNo;
        $scope.GenericStrength = row.entity.GenericStrength;
        $scope.DosageForm = row.entity.DosageName;
        $scope.Remarks = row.entity.Remarks;

        $scope.RequisitonToolsNo = row.entity.RequisitionToolsNo;
        $scope.CompanyCode = row.entity.CompanyCode;
        $scope.RequisitonToolsDate = $filter('FullDateTime')(row.entity.RequisitionToolsDate);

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
            url: MyApp.rootPath + "PurchaseReqTools/GetRequisitionDtlList",
            data: { mstId: $scope.uiID }
        }).then(function (response) {
            if (response.data !== "" && response.data.length > 0) {
                $scope.gridRequisitionOptions.data = response.data;
                $scope.ItemDetails = response.data;
            } else {
                toastr.warning("No Data Found!");
            }
        }, function () {
            toastr.warning("Error Occurred");
        });
    };

    //*****************************Document Upload*******************************//

    var columnDocList = [
        { name: 'ID', displayName: "ID", visible: false },
        { name: 'PrNo', displayName: "Pr No", visible: false },
        { name: 'DocName', displayName: "Document Name", width: "450" },
        { name: 'FileName', displayName: "File Name", visible: false },
        { name: 'FilePath', displayName: "FilePath", visible: false },
        { name: 'DownloadAction ', enableFiltering: false, displayName: "Action", cellTemplate: '<button class="btn btn-success btn-sm" ng-click="grid.appScope.downloadgridDocOptions(row)"><i class="fa fa-download"></i>&nbspDownload</button>', width: "200" },
        { name: 'ViewAction ', enableFiltering: false, displayName: "Action", cellTemplate: '<button class="btn btn-primary btn-sm"" ng-click="grid.appScope.viewgridDocOptions(row)"><i class="fa fa-eye"></i>&nbspView</button>', width: "200" },
        { name: 'DeleteAction', enableFiltering: false, displayName: "Action", cellTemplate: '<button class="btn btn-danger btn-sm" ng-click="grid.appScope.deletegridDocOptions(row)"><i class="fa fa-remove"></i>&nbspRemove</button>', width: "200" }
    ];

    $scope.gridDocOptions = {
        enableCellEdit: false,
        enableFiltering: true,
        enableSorting: true,
        enableColumnResizing: true,
        columnDefs: columnDocList
        //rowTemplate: rowDocument()
    };

    $scope.viewgridDocOptions = function (row) {
        var src = row.entity.FilePath;
        var win = window.open();
        win.document.write('<embed src="' + src + '" width="100%" height="100%">');
    }

    $scope.downloadgridDocOptions = function (row) {
        var src = row.entity.FilePath;
        var fileName = row.entity.FileName.split(".pdf");
        $(".bg-light-blue")
            .append(
            '<a role="button" id="download_PDF" href="' + src + '" download="' + fileName[0] + '">Download</a>');
        $('#download_PDF')[0].click();
        $('#download_PDF').remove();
        win.document.write('<embed src="' + src + '" width="100%" height="100%">');
    }

    $scope.deletegridDocOptions = function (row) {
        var r = confirm("Do You want to Delete?");
        if (r) {
            var folderName = 'PurchaseReqTools';
            var fileName = row.entity.FileName;
            var id = row.entity.ID;
            var prNo = row.entity.PrNo;
            $http({
                method: "POST",
                url: MyApp.rootPath + "Home/DeleteDoc",
                params: { FolderName: folderName, FileName: fileName, PrNo: prNo, ID: id }
            }).then(function (response) {
                if (response.data.Message !== " ") {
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

    $scope.UploadDocument = function (FolderName, MstrID) {
        var trackNo = '';
        if ($scope.frmPurchaseReqTools.ItemDetails.RequisitonToolsDtlCode === "") {
            toastr.warning("Upload File: No Saved Data Found!");
            return false;
        } else {
            trackNo = $scope.frmPurchaseReqTools.ItemDetails.RequisitonToolsDtlCode;
        }
        var DocName = $("#DocName").val();
        //var prNo = $("#" + MstrID).val();
        var prNo = $scope.uiID;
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
        //var myID = 3; //uncomment this to make sure the ajax URL works
        if (files.length > 0) {
            if (window.FormData !== undefined) {
                var data = new FormData();
                for (var x = 0; x < files.length; x++) {
                    data.append("file" + x, files[x]);
                }

                $.ajax({
                    type: "POST",
                    url: MyApp.rootPath +
                        'Home/UploadManager?FolderName=' +
                        FolderName +
                        '&PrNo=' +
                        prNo +
                        '&DocName=' +
                        DocName +
                        '&TrackNo=' +
                        trackNo,
                    contentType: false,
                    processData: false,
                    data: data,
                    success: function (resposnse) {
                        if (resposnse.Message === "done") {
                            $scope.GetDocinfo(trackNo);
                        } else {
                            toastr.warning(" Upload Failed!");
                        }
                    },
                    error: function (xhr, status, p3, p4) {
                        var err = "Error " + " " + status + " " + p3 + " " + p4;
                        if (xhr.responseText && xhr.responseText[0] === "{")
                            err = JSON.parse(xhr.responseText).Message;
                        console.log(err);
                    }
                });
            } else {
                alert("This browser doesn't support HTML5 file uploads!");
            }
        }
    };

    $scope.DocLoad = function () {
        $scope.GetDocinfo($scope.frmPurchaseReqTools.ItemDetails.RequisitonToolsDtlCode);
    }

    $scope.GetDocinfo = function (trkNo) {
        $scope.gridDocOptions.data = [];
        $http({
            method: "POST",
            url: MyApp.rootPath + "Home/GetDocInfo",
            params: { PrNo: $scope.uiID, FormName: "frmPurchaseReqTools", TrackNo: trkNo }
        }).then(function (response) {
            if (response.data !== "") {
                $scope.gridDocOptions.data = response.data;
            }
        }, function () {
            toastr.warning("Error Occurred");
        });
    }
});