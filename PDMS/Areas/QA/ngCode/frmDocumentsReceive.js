app.controller("DocumentsReceiveCtrl", function ($scope, $http, $filter) {
    $scope.EventPerm(101);
    $scope.btnSaveValue = "Save";
    $scope.isDisabled = false;
    $scope.showAdd = false;
    var flag = "Save";
    var index = null;

    //*******Project List Detail************

    $scope.GetProjectList = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "DocumentsReceive/GetProjectList"
        }).then(function (response) {
            if (response.data != "") {
                $('#AllProjectModal').modal('show');
                $scope.Reset();
                $scope.gridAllProjectOptions.data = response.data;
            } else {
                toastr.warning("No Data Found!");
            }
        },
            function () {
                toastr.warning("Error Occurred");
            });
    }

    var columnProjectList = [
        { name: 'Department', displayName: "Department", width: 100 },
        { name: 'ProjectNo', displayName: "Project No", width: 100 },
        { name: 'SendDocMstID', width: 100, visible: false },
        { name: 'DepartmentCode', width: 100, visible: false },
        { name: 'SendBy', width: 100, visible: false },
        { name: 'ApprovalDate', displayName: "Approval Date", cellFilter: "FullDateTime", width: 100, visible: false },
        { name: 'GenericStrength', displayName: "Generic & Strength", width: 300 },
        { name: 'DosageName', displayName: "Dosage Form", width: 100 },
        { name: 'TherapeuticName', displayName: "Therapeutic Class", width: 150 },
        { name: 'ItemTypeName', displayName: "ItemTypeName", width: 80 },
        { name: 'ItemTypeCode', displayName: "ItemTypeCode", width: 200, visible: false },
        { name: 'ItemName', displayName: "Item Name", width: 200 }
    ];

    $scope.gridAllProjectOptions = {
        enableFiltering: true,
        enableSorting: true,
        paginationPageSizes: [8, 16, 24],
        paginationPageSize: 8,
        enableColumnResizing: true,
        columnDefs: columnProjectList,
        rowTemplate: rowTemplate(),
        onRegisterApi: function (gridApi) {
            $scope.gridAllProjectOptions = gridApi;
        }
    };

    function rowTemplate() {
        return '<div ng-dblclick="grid.appScope.rowDblClickComp(row)" >' +
            '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    }

    $scope.rowDblClickComp = function (row) {
        $scope.ProjectNo = row.entity.ProjectNo;
        $scope.SendDocMstID = row.entity.SendDocMstID;
        $scope.GenericStrength = row.entity.GenericStrength;
        $scope.DosageForm = row.entity.DosageName;
        $scope.TherapeuticClass = row.entity.TherapeuticName;
        $scope.ItemTypeCode = row.entity.ItemTypeCode;
        $scope.ItemTypeName = row.entity.ItemTypeName;
        $scope.ItemName = row.entity.ItemName;
        $scope.SendBy = row.entity.SendBy;

        $('#AllProjectModal').modal('hide');
        $scope.GetSendDocList();
    };

    //************* end of Project  List**********************

    //****** doc receive***////////////

    $scope.GetSendDocList = function () {
        $http({
            method: "post",
            url: MyApp.rootPath + "DocumentsReceive/GetSendDocList",
            datatype: "json",
            data: { ProjectNo: $scope.ProjectNo, ItemName: $scope.ItemName, SendNo: $scope.SendDocMstID }
        }).then(function (response) {
            if (response.data != "") {
                // $('#DocumentsSendListModal').modal('show');
                //$scope.Reset();
                $scope.gridDocumentsSendListOptions.data = response.data;
            } else {
                toastr.warning("No Data Found!");
            }
        },
            function () {
                toastr.warning("Error Occurred");
            });
    }

    var columnDocSendList = [

        { name: 'DocTrackCode', displayName: "DocTrackCode", width: 100, visible: false },
        { name: 'DocumentsName', displayName: "Documents Name", width: 300 },
        { name: 'SendDate', displayName: "SendDate", width: 150 },
        { name: 'ReceiveDate', displayName: "Receive Date", width: 150 },
        { name: 'Remarks', displayName: "Remarks", width: 350 },
        { name: 'Edit Action ', displayName: "Action", enableFiltering: false, width: "100", cellTemplate: '<div style="text-align:center;position: relative;width:100%;padding:2px 2px 2px 5px;"><button class="btn btn-success btn-sm" ng-click="grid.appScope.editItemGrid(row)"><i class="fa fa-edit"></i>&nbspEdit</button></div>' }

    ];

    $scope.gridDocumentsSendListOptions = {
        enableFiltering: true,
        enableSorting: true,
        paginationPageSizes: [8, 16, 24],
        paginationPageSize: 8,
        enableColumnResizing: true,
        columnDefs: columnDocSendList,
        // enableRowSelection:true,
        rowTemplate: rowDocTemplate()
        //rowSelectionChanged: function(row) {
        //    $scope.GetDocinfo(row.entity.DocTrackCode);
        //}
    };

    function rowDocTemplate() {
        return '<div ng-dblclick="grid.appScope.rowDblClickDoc(row)" >' +
            '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    }

    $scope.rowDblClickDoc = function (row) {
        if (flag == "Update") {
            $scope.GetDocinfo(row.entity.DocTrackCode);
        } else {
            toastr.warning("First save the Document!");
        }
    };

    //////******* end  of doc send list*********///////////

    $scope.Reset = function () {
        $scope.ProjectNo = "";
        $scope.GenericStrength = "";
        $scope.TherapeuticClass = "";
        $scope.DosageForm = "";
        $scope.ItemName = "";
        $scope.ItemTypeName = "";
        $scope.ItemTypeCode = "";
        $scope.Status = "";
        $scope.Remarks = "";
        $scope.btnSaveValue = "Save";
        $scope.DocTrackCode = "";
        $scope.gridDocumentsSendListOptions.data = [];
        $scope.gridDocOptions.data = [];
        var fileElement = angular.element('#DocFile');
        angular.element(fileElement).val(null);
        $scope.DocName = "";
        $scope.showAdd = false;
        flag = "Save";
    };

    //************** add grid**************//

    $scope.ShowDataPopUp = function () {
        $scope.drpdownField = true;
        $scope.txtField = false;
        $scope.DocumentsName = "";
        $scope.SendDate = "";

        $http({
            method: "post",
            url: MyApp.rootPath + "DocumentsReceive/GetPendingDocList",
            datatype: "json",
            data: { ProjectNo: $scope.ProjectNo, ItemName: $scope.ItemName, MstID: $scope.SendDocMstID }
        }).then(function (response) {
            $scope.DocDetails = response.data;
        }, function () {
            toastr.warning("Error Occurred!");
        });

        $scope.ReceiveDate = $.datepicker.formatDate('dd/mm/yy', new Date());
        $scope.DtlRemarks = "";
        index = null;
        $('#DocumentsSendListModal').modal('show');
    }

    $scope.editItemGrid = function (row) {
        $('#DocumentsSendListModal').modal('show');

        $scope.txtField = true;
        $scope.drpdownField = false;

        $scope.DocumentsName = row.entity.DocumentsName;
        $scope.SendDate = row.entity.SendDate;
        $scope.ReceiveDate = row.entity.ReceiveDate;
        $scope.DtlRemarks = row.entity.Remarks;
        $scope.DocTrackCode = row.entity.DocTrackCode;

        index = $scope.gridDocumentsSendListOptions.data.indexOf(row.entity);
    };

    $scope.addRowToItemGrid = function () {
        // $scope.EditGrid = false;

        if (index != null) {
            $scope.gridDocumentsSendListOptions.data.splice(index, 1);
        }
        var gridDocumentsSendListOptions = $scope.gridDocumentsSendListOptions.data;
        rowCount = gridDocumentsSendListOptions.length;

        if (rowCount == 0) {
            rowCount = 1;
        }
        else {
            var lastNo = parseInt(rowCount) - 1;
            rowCount = $scope.gridDocumentsSendListOptions.data[lastNo].SlNo;
            rowCount = rowCount + 1;
        }

        $scope.gridDocumentsSendListOptions.data.push({
            DocumentsReceiveDtlID: "",
            DocumentsReceiveMstID: "",
            DocTrackCode: $scope.DocTrackCode,
            SlNo: rowCount,
            DocumentsName: $scope.DocumentsName,
            SendDate: $scope.SendDate,
            ReceiveDate: $scope.ReceiveDate,
            Remarks: $scope.DtlRemarks
        });

        //  $scope.DocDetails = $scope.gridDocSendOptions.data;
        $scope.DocumentsName = "";
        $scope.DocTrackCode = "";
        $scope.SendDate = "";
        $scope.ReceiveDate = "";
        $scope.DtlRemarks = "";
        flag = "Save";

        index = null;
        $('#DocumentsSendListModal').modal('hide');
    };

    $scope.deleteItemGrid = function (row) {
        index = $scope.gridDocumentsSendListOptions.data.indexOf(row.entity);
        $scope.gridDocumentsSendListOptions.data.splice(index, 1);
        $scope.gridDocOptions.data = [];
    };

    //*******Save data*********//

    $scope.SaveData = function () {
        $scope.DocumentsReceiveMst = {};
        $scope.DocumentsReceiveMst.DocumentsReceiveMstID = $scope.DocumentsReceiveMstID;
        $scope.DocumentsReceiveMst.ProjectNo = $scope.ProjectNo;
        $scope.DocumentsReceiveMst.ItemTypeCode = $scope.ItemTypeCode;
        $scope.DocumentsReceiveMst.ItemName = $scope.ItemName;
        $scope.DocumentsReceiveMst.SendBy = $scope.SendBy;
        $scope.DocumentsReceiveMst.Remarks = $scope.Remarks;
        $scope.DocumentsReceiveMst.SendDocMstID = $scope.SendDocMstID;

        var DocumentsReceiveDtl = $scope.gridDocumentsSendListOptions.data;

        if (DocumentsReceiveDtl != '') {
            $http({
                method: "post",
                url: MyApp.rootPath + "DocumentsReceive/SaveDocumentsReceive",
                datatype: "json",
                data: { mst: $scope.DocumentsReceiveMst, dtls: DocumentsReceiveDtl, formName: $scope.FormTitle, deptName: $scope.MenuName }
            }).then(function (response) {
                if (response.data.Status === "Yes") {
                    OperationMsg(response.data.Mode);
                    $scope.DocumentsReceiveMstID = response.data.ID;
                    $scope.btnSaveValue = "Update";
                    flag = "Update";
                    $scope.isDisabled = true;
                } else {
                    toastr.error("Failed!");
                }
            });
        } else {
            toastr.error("Please enter details data!!!");
        }
    };

    var columnDocList = [
        { name: 'ID', displayName: "ID", visible: false },
        { name: 'PrNo', displayName: "Pr No", visible: false },
        { name: 'DocName', displayName: "Document Name", width: "450" },
        { name: 'FileName', displayName: "File Name", visible: false },
        { name: 'FilePath', displayName: "FilePath", visible: false },
        { name: 'DownloadAction ', enableFiltering: false, displayName: "Action", cellTemplate: '<button class="btn btn-success btn-sm" ng-click="grid.appScope.downloadgridDocOptions(row)"><i class="fa fa-download"></i>&nbspDownload</button>', width: "300" },
        { name: 'ViewAction ', enableFiltering: false, displayName: "Action", cellTemplate: '<button class="btn btn-primary btn-sm"" ng-click="grid.appScope.viewgridDocOptions(row)"><i class="fa fa-eye"></i>&nbspView</button>', width: "300" }
        //  { name: 'DeleteAction', enableFiltering: false, displayName: "Action", cellTemplate: '<button class="btn btn-danger btn-sm" ng-click="grid.appScope.deletegridDocOptions(row)"><i class="fa fa-remove"></i>&nbspRemove</button>', width: "200" }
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
            var FolderName = '';
            var FileName = row.entity.FileName;
            var ID = row.entity.ID;
            var ProposalNo = row.entity.PrNo;
            $http({
                method: "POST",
                url: MyApp.rootPath + "Home/DeleteDoc",
                 params: { FolderName: FolderName, FileName: FileName, ID: ID, PrNo: ProposalNo }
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
    //****** end of save ******//

    //*********** search *********//

    $scope.GetDocumentsReceiveList = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "DocumentsReceive/GetDocReceiveMstList"
        }).then(function (response) {
            if (response.data !== "" && response.data.length > 0) {
                $('#DocReceiveListModal').modal('show');
                $scope.gridDocRecvListOptions.data = response.data;
                $scope.showAdd = true;
                flag = "Update";
            } else {
                toastr.warning("No Data Found!");
            }
        }, function () {
            toastr.warning("Error Occurred");
        });
    };

    var columnMstList = [
        { name: 'Department', displayName: "Department", width: "100" },
        { name: 'ProjectNo', displayName: "Project No", width: "80" },
        { name: 'SendDocMstID', displayName: "ni", visible: false },
        { name: 'DocumentsReceiveMstID', visible: false },
        { name: 'GenericStrength', displayName: "Generic Strength", width: "250" },
        { name: 'DosageForm', displayName: "Dosage Form", width: "100" },
        { name: 'TherapeuticClass', displayName: "Therapeutic Class", width: "150" },
        { name: 'ItemTypeCode', displayName: "ItemTypeCode", width: "300", visible: false },
        { name: 'ItemTypeName', displayName: "Type", width: "100" },
        { name: 'ItemName', displayName: "ItemName", width: "250" },
        { name: 'ReceiveDepartmentCode', displayName: "DepartmentCode", width: "300", visible: false },
        { name: 'DepartmentName', displayName: "DepartmentName", width: "100" },
        { name: 'Remarks', displayName: "Remarks", visible: false }

    ];

    $scope.gridDocRecvListOptions = {
        enableFiltering: true,
        enableSorting: true,
        // enableHorizontalScrollbar: true,
        // enableVerticalScrollbar: true,
        enableColumnResizing: true,
        enableRowSelection: true,
        columnDefs: columnMstList,
        rowTemplate: rowTemplateSearch()
    };

    function rowTemplateSearch() {
        return '<div ng-class="{ \'grey\':row.entity.ApprovedStatus!=undefiened }" ng-dblclick="grid.appScope.rowDblClickSearch(row)" >' +
            '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    }
    $scope.rowDblClickSearch = function (row) {
        $scope.DocumentsReceiveMstID = row.entity.DocumentsReceiveMstID;
        $scope.SendDocMstID = row.entity.SendDocMstID;
        $scope.ProjectNo = row.entity.ProjectNo;
        $scope.GenericStrength = row.entity.GenericStrength;
        $scope.DosageForm = row.entity.DosageForm;
        $scope.TherapeuticClass = row.entity.TherapeuticClass;
        $scope.ItemName = row.entity.ItemName;
        $scope.ItemTypeName = row.entity.ItemTypeName;
        $scope.ItemTypeCode = row.entity.ItemTypeCode;
        $scope.Remarks = row.entity.Remarks;

        $scope.GetDocumentsReceiveDtlList();
        $('#DocReceiveListModal').modal('hide');
    };

    $scope.GetDocumentsReceiveDtlList = function () {
        $http({
            method: "POST",
            url: MyApp.rootPath + "DocumentsReceive/GetDocReceiveDtlList",
            data: { mstId: $scope.DocumentsReceiveMstID }
        }).then(function (response) {
            if (response.data !== "" && response.data.length > 0) {
                $scope.gridDocumentsSendListOptions.data = response.data;
                // $scope.DocDetails = response.data;
            } else {
                toastr.warning("No Data Found!");
            }
        }, function () {
            toastr.warning("Error Occurred");
        });
    };

    //****** end of search *******//

    $scope.GetDocinfo = function (trkNo) {
        $scope.gridDocOptions.data = [];
        $http({
            method: "POST",
            url: MyApp.rootPath + "Home/GetDocInfo",
            params: { PrNo: $scope.ProjectNo, FormName: "frmDocSend", TrackNo: trkNo }
        }).then(function (response) {
            if (response.data !== "") {
                $scope.gridDocOptions.data = response.data;
            }
        }, function () {
            toastr.warning("Error Occurred");
        });
    };

    //**** pending DocList*******//

    $scope.GetDocList = function () {
        $scope.DocumentsName = $scope.frmDocDetails.DocDetails.DocumentsName;
        $scope.SendDate = $scope.frmDocDetails.DocDetails.SendDate;
        $scope.DocTrackCode = $scope.frmDocDetails.DocDetails.DocTrackCode;
    }
});