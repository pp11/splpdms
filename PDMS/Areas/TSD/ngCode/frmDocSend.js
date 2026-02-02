app.controller("DocSendCtrl", function ($scope, $http, $filter) {
    $scope.EventPerm(68);
    $scope.btnSaveValue = "Save";
    $scope.isDisabled = false;

    var index = null;

    //*******Project List Detail************

    $scope.GetProjectList = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "DocSend/GetProjectList"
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
        { name: 'Department', displayName: "Department", width: "100" },
        { name: 'ProjectNo', displayName: "Project No", width: 100 },
        { name: 'ApprovalDate', displayName: "Approval Date", cellFilter: "FullDateTime", visible: false },
        { name: 'GenericStrength', displayName: "Generic & Strength", width: 400 },
        { name: 'DosageName', displayName: "Dosage Form", width: 250 },
        { name: 'TherapeuticName', displayName: "Therapeutic Class", width: 200 }

    ];
    $scope.gridAllProjectOptions = {
        enableFiltering: true,
        //enableHorizontalScrollbar: true,
        //enableVerticalScrollbar: true,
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
        $scope.Reset();
        $scope.ProjectNo = row.entity.ProjectNo;
        $scope.GenericStrength = row.entity.GenericStrength;
        $scope.DosageForm = row.entity.DosageName;
        $scope.TherapeuticClass = row.entity.TherapeuticName;
        $('#AllProjectModal').modal('hide');
    };

    //************* end of Project  List**********************

    $scope.Reset = function () {
        $scope.SendDocMstID = "";
        $scope.ProjectNo = "";
        $scope.GenericStrength = "";
        $scope.TherapeuticClass = "";
        $scope.DosageForm = "";
        $scope.Status = "";
        //  $scope.StartTimeModal = "";
        // $scope.EndTimeModal = "";
        $scope.Remarks = "";
        $scope.btnSaveValue = "Save";
        $scope.DocTrackCode = "";
        $scope.gridDocSendOptions.data = [];
        $scope.frmDocSend.Department = "";
        $scope.frmDocSend.ItemType = "";
        $scope.frmDocSend.ItemName = "";

        $scope.frmDocSend.DocDetails = undefined;
        $scope.gridDocOptions.data = [];
        $scope.DocDetails = [];
        var fileElement = angular.element('#DocFile');
        angular.element(fileElement).val(null);
        $scope.DocName = "";
    };

    //**************************Docinfo************************************//

    //************************end of Docinfo*******************************************//

    //*********** get Department List***************//

    $http({
        method: "GET",
        url: MyApp.rootPath + "DepartmentInfo/GetActiveDepartmentInfoList"
    }).then(function (response) {
        $scope.DepartmentInfoes = response.data;
    }, function () {
        toastr.warning("Error Occurred!");
    });

    //*************** get  Item  List **************//

    $http({
        method: "GET",
        url: MyApp.rootPath + "ItemType/GetActiveItemTypeList"
    }).then(function (response) {
        $scope.ItemType = response.data;
    }, function () {
        toastr.warning("Error Occurred!");
    });

    $scope.GetItemDetailsInfo = function () {
        $scope.frmDocSend.ItemName = undefined;
        $http({
            method: "POST",
            url: MyApp.rootPath + "DocSend/GetItemDetailsByItemTypeCode",
            datatype: "json",
            data: { ItemTypeCode: $scope.frmDocSend.ItemType.ItemTypeCode, ProjectNo: $scope.ProjectNo }
        }).then(function (response) {
            $scope.VW_ProjectWiseItemList = response.data;
        }, function () {
            toastr.warning("Error Occurred!");
        });
    }

    //************** add grid**************//

    $scope.ShowDataPopUp = function () {
        $scope.DocumentsName = "";
        $scope.SendDate = "";
        $scope.DtlRemarks = "";
        index = null;
        $('#DocSendModal').modal('show');
    }
    var DocDetailsColumnList = [
        { name: 'SendDocDtlID', visible: false },
        { name: 'SendDocMstID', visible: false },
        { name: 'DocTrackCode', displayName: "No", width: 50, visible: false },
        { name: 'SlNo', displayName: "Sl No", width: "80" },
        { name: 'DocumentsName', displayName: "Documents Name", width: "350" },
        { name: 'SendDate', displayName: "Send Date", width: "100" },
        { name: 'Remarks', displayName: "Remarks", width: "300" },
        { name: 'Edit Action ', displayName: "Action", enableFiltering: false, width: "100", cellTemplate: '<div style="text-align:center;position: relative;width:100%;padding:2px 2px 2px 5px;"><button class="btn btn-success btn-sm" ng-click="grid.appScope.editItemGrid(row)"><i class="fa fa-edit"></i>&nbspEdit</button></div>' },
        {
            name: 'Delete Action', displayName: "Action", enableFiltering: false, width: "100",
            cellTemplate: '<div style="text-align:center;position: relative;width:100%;padding:2px 2px 2px 5px;"><button class="btn btn-danger btn-sm" ng-click="grid.appScope.deleteItemGrid(row)"><i class="fa fa-remove"></i>&nbspDelete</button></div>'
        }
    ];
    $scope.gridDocSendOptions = {
        enableFiltering: true,
        enableSorting: true,
        enableColumnResizing: true,
        paginationPageSizes: [8, 16, 24],
        paginationPageSize: 8,
        columnDefs: DocDetailsColumnList,
        rowTemplate: rowTemplateDoc()
    };
    function rowTemplateDoc() {
        return '<div ng-dblclick="grid.appScope.rowDblClickDoc(row)" >' +
            '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    }
    $scope.rowDblClickDoc = function (row) {
        $scope.frmDocSend.DocDetails = row.entity;
        //alert("test");
        $scope.GetDocinfo(row.entity.DocTrackCode);
    };

    $scope.editItemGrid = function (row) {
        $('#DocSendModal').modal('show');

        //   $scope.Addgrid = false;
        // $scope.frmApiInfo.ItemType = row.entity;
        $scope.DocumentsName = row.entity.DocumentsName;
        $scope.SendDate = row.entity.SendDate;
        $scope.DtlRemarks = row.entity.Remarks;
        $scope.SlNo = row.entity.SlNo;

        index = $scope.gridDocSendOptions.data.indexOf(row.entity);
    };

    $scope.addRowToItemGrid = function () {
        // $scope.EditGrid = false ;

        if (index != null) {
            $scope.gridDocSendOptions.data.splice(index, 1);
        }
        var gridDocSendOptions = $scope.gridDocSendOptions.data;
        rowCount = gridDocSendOptions.length;

        if (rowCount == 0) {
            rowCount = 1;
        }
        else {
            var lastNo = parseInt(rowCount) - 1;
            rowCount = $scope.gridDocSendOptions.data[lastNo].SlNo;
            rowCount = rowCount + 1;
        }

        //var gridDoc = $scope.gridDocSendOptions.data.columnDefs[DocumentsName];

        $scope.gridDocSendOptions.data.push({
            SendDocDtlID: "",
            SendDocMstID: "",
            DocTrackCode: "",
            SlNo: rowCount,
            DocumentsName: $scope.DocumentsName,
            SendDate: $scope.SendDate,
            Remarks: $scope.DtlRemarks
        });

        $scope.DocDetails = $scope.gridDocSendOptions.data;
        $scope.DocumentsName = "";
        $scope.SendDate = "";
        $scope.DtlRemarks = "";

        index = null;
        $('#DocSendModal').modal('hide');
    };

    $scope.deleteItemGrid = function (row) {
        $http({
            method: "POST",
            url: MyApp.rootPath + "DocSend/GetCount",
            datatype: "json",
            data: { DocTrackCode: row.entity.DocTrackCode }
        }).then(function (response) {
            if (response.data.Code > 0) {
                toastr.error("Document is already Received");
            } else {
                index = $scope.gridDocSendOptions.data.indexOf(row.entity);
                $scope.gridDocSendOptions.data.splice(index, 1);
            }
        });
    };

    $scope.SaveData = function () {
        $scope.TsdSendDocMst = {};
        $scope.TsdSendDocMst.SendDocMstID = $scope.SendDocMstID;
        $scope.TsdSendDocMst.ProjectNo = $scope.ProjectNo;
        $scope.TsdSendDocMst.DepartmentCode = $scope.frmDocSend.Department.DepartmentCode;
        $scope.TsdSendDocMst.ItemTypeCode = $scope.frmDocSend.ItemType.ItemTypeCode;
        $scope.TsdSendDocMst.ItemName = $scope.frmDocSend.ItemName.ItemName;
        // $scope.TsdSendDocMst.DocTrackCode = $scope.DocTrackCode;
        var TsdSendDocDtl = $scope.gridDocSendOptions.data;

        if (TsdSendDocDtl != '') {
            $http({
                method: "post",
                url: MyApp.rootPath + "DocSend/SaveDocSend",
                datatype: "json",
                //data: { proposalMst: $scope.SaveDb, proposalMarketBdDtl: existingProductData, proposalReferenceDtl: referenceProductData }
                data: { mst: $scope.TsdSendDocMst, dtls: TsdSendDocDtl, formName: $scope.FormTitle, deptName: $scope.MenuName }
            }).then(function (response) {
                if (response.data.Status === "Yes") {
                    OperationMsg(response.data.Mode);
                    $scope.SendDocMstID = response.data.ID;
                    $scope.btnSaveValue = "Update";
                    $scope.isDisabled = true;

                    // $scope.GetDocSendDtlList();

                    /////
                    $http({
                        method: "POST",
                        url: MyApp.rootPath + "DocSend/GetDocSendDtlList",
                        data: { mstId: response.data.ID }
                    }).then(function (response) {
                        if (response.data !== "" && response.data.length > 0) {
                            $scope.gridDocSendOptions.data = response.data;
                            $scope.DocDetails = response.data;
                            $scope.DocName = "";
                            $scope.frmDocSend.DocDetails = undefined;
                            var fileElement = angular.element('#DocFile');
                            angular.element(fileElement).val(null);
                        } else {
                            toastr.warning("No Data Found!");
                        }
                    }, function () {
                        toastr.warning("Error Occurred");
                    });
                    //////////
                } else {
                    toastr.error("Failed!");
                }
            });
        } else {
            toastr.error("Please enter details data!!!");
        }
    };

    $scope.GetDocSendList = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "DocSend/GetDocSendMstList"
        }).then(function (response) {
            if (response.data !== "" && response.data.length > 0) {
                $('#DocSendListModal').modal('show');
                $scope.gridDocSendListOptions.data = response.data;
            } else {
                toastr.warning("No Data Found!");
            }
        }, function () {
            toastr.warning("Error Occurred");
        });
    };

    var columnFDList = [
        { name: 'Department', displayName: "Department", width: "100" },
        { name: 'ProjectNo', displayName: "Project No", width: "100" },
        { name: 'SendDocMstID', visible: false },
        { name: 'GenericStrength', displayName: "Generic Strength", width: "250" },
        { name: 'DosageForm', displayName: "Dosage Form", width: "100" },
        { name: 'TherapeuticClass', displayName: "Therapeutic Class", width: "150", visible: false },
        { name: 'ItemTypeCode', displayName: "ItemTypeCode", width: "300", visible: false },
        { name: 'ItemTypeName', displayName: "Type", width: "100" },
        { name: 'ItemName', displayName: "ItemName", width: "300" },
        { name: 'DepartmentCode', displayName: "DepartmentCode", width: "300", visible: false },
        { name: 'DepartmentName', displayName: "DepartmentName", width: "100" },
        { name: 'Remarks', displayName: "Remarks", visible: false }

    ];

    $scope.gridDocSendListOptions = {
        enableFiltering: true,
        enableSorting: true,
        enableColumnResizing: true,
        paginationPageSizes: [8, 16, 24],
        paginationPageSize: 8,
        columnDefs: columnFDList,
        rowTemplate: rowTemplateSearch()
    };

    function rowTemplateSearch() {
        return '<div ng-class="{ \'grey\':row.entity.ApprovedStatus!=undefiened }" ng-dblclick="grid.appScope.rowDblClickCompSearch(row)" >' +
            '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    }
    $scope.rowDblClickCompSearch = function (row) {
        $scope.btnSaveValue = "Update";
        $scope.SendDocMstID = row.entity.SendDocMstID;
        $scope.ProjectNo = row.entity.ProjectNo;
        $scope.GenericStrength = row.entity.GenericStrength;
        $scope.DosageForm = row.entity.DosageForm;
        $scope.TherapeuticClass = row.entity.TherapeuticClass;
        $scope.frmDocSend.Department = row.entity;
        $scope.frmDocSend.ItemName = row.entity;
        $scope.frmDocSend.ItemType = row.entity;
        $scope.Remarks = row.entity.Remarks;

        $scope.GetDocSendDtlList();
        $('#DocSendListModal').modal('hide');
    };

    $scope.GetDocSendDtlList = function () {
        $http({
            method: "POST",
            url: MyApp.rootPath + "DocSend/GetDocSendDtlList",
            data: { mstId: $scope.SendDocMstID }
        }).then(function (response) {
            if (response.data !== "" && response.data.length > 0) {
                $scope.gridDocSendOptions.data = response.data;
                $scope.DocDetails = response.data;
            } else {
                toastr.warning("No Data Found!");
            }
        }, function () {
            toastr.warning("Error Occurred");
        });
    };

    //******** UPLOAD doc***********//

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

    $scope.UploadDocument = function (FolderName, MstrID) {
        var trackNo = '';
        if ($scope.frmDocSend.DocDetails != undefined) {
            if ($scope.frmDocSend.DocDetails.DocTrackCode === "") {
                toastr.warning("Document: <b>" + $scope.frmDocSend.DocDetails.DocumentsName + "</b> is not saved yet!");
                return false;
            } else {
                trackNo = $scope.frmDocSend.DocDetails.DocTrackCode;
            }
        }
        else {
            toastr.warning("Please Select a Document Name");
            return false;
        }
        var DocName = $("#DocName").val();
        if (DocName == null || DocName == "") {
            toastr.warning("Please Enter File Name");
            return false;
        }
        var prNo = $scope.ProjectNo;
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
                            $scope.GetDocinfo($scope.frmDocSend.DocDetails.DocTrackCode);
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
    }

    //******* end of doc loading*********//
});