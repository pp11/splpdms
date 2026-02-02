app.controller("MaterialRequisitionCtrl", function ($scope, $http, $filter) {
    $scope.EventPerm(132);
    $scope.btnSaveValue = "Save";
    $scope.isDisabled = false;
    var index = null;

    //**************Analytical Method Development************

    $scope.GetMaterialRequisitionList = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "MaterialRequisition/GetMaterialRequisitionList"
        }).then(function (response) {
            if (response.data != "") {
                $('#MaterialRequisitionModal').modal('show');
                $scope.gridMaterialRequisitionOptions.data = response.data;
            } else {
                toastr.warning("No Data Found!");
            }
        },
            function () {
                toastr.warning("Error Occurred");
            });
    }

    var columnMaterialRequisitionList = [
        { name: 'MaterialRequisitionID', displayName: "Material equisition ID", visible: false },
        { name: 'ProjectNo', displayName: "Project No", width: 100 },
        { name: 'GenericStrength', displayName: "Generic & Strength", width: 300 },
        { name: 'DosageName', displayName: "Dosage Form", width: 100 },
        { name: 'TherapeuticName', displayName: "Therapeutic Class", width: 100 },
        { name: 'RequisitionDate', displayName: "Requisition Date", cellFilter: "FullDateTime", width: 120 },
        { name: 'ReceiveDate', displayName: "Receive Date", cellFilter: "FullDateTime", width: 120 },
        { name: 'Remarks', displayName: "Remarks", width: 120, visible: false }
    ];

    $scope.gridMaterialRequisitionOptions = {
        enableFiltering: true,
        enableSorting: true,
        paginationPageSizes: [8, 16, 24],
        paginationPageSize: 8,
        enableColumnResizing: true,
        columnDefs: columnMaterialRequisitionList,
        rowTemplate: rowMaterialRequisitionTemplate(),
        onRegisterApi: function (gridApi) {
            $scope.gridMaterialRequisitionOptions = gridApi;
        }
    };

    function rowMaterialRequisitionTemplate() {
        return '<div ng-dblclick="grid.appScope.rowDblClickMaterialRequisition(row)" >' +
            '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    }

    $scope.rowDblClickMaterialRequisition = function (row) {
        $scope.ProjectNo = row.entity.ProjectNo;
        $scope.MaterialRequisitionID = row.entity.MaterialRequisitionID;
        $scope.RequisitionDate = $filter('FullDateTime')(row.entity.RequisitionDate);
        $scope.ReceiveDate = $filter('FullDateTime')(row.entity.ReceiveDate); //row.entity.EndDate;
        $scope.GenericStrength = row.entity.GenericStrength;
        $scope.DosageForm = row.entity.DosageName;
        $scope.TherapeuticClass = row.entity.TherapeuticName;
        $scope.Remarks = row.entity.Remarks;
        $scope.btnSaveValue = "Update";
        $scope.GetDocinfo($scope.MaterialRequisitionID);
        $('#MaterialRequisitionModal').modal('hide');
    };

    //************end of Gap Analysis Search******************

    //*******Project List Detail************

    $scope.GetProjectList = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "MaterialRequisition/GetProjectList"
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
        { name: 'ProjectNo', displayName: "Project No", width: 100 },
        { name: 'ApprovalDate', displayName: "Approval Date", cellFilter: "FullDateTime", width: 100 },
        { name: 'GenericStrength', displayName: "Generic & Strength", width: 400 },
        { name: 'DosageName', displayName: "Dosage Form", width: 120 },
        { name: 'TherapeuticName', displayName: "Therapeutic Class", width: 200 }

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
        $scope.GenericStrength = row.entity.GenericStrength;
        $scope.DosageForm = row.entity.DosageName;
        $scope.TherapeuticClass = row.entity.TherapeuticName;
        $('#AllProjectModal').modal('hide');
    };

    //************* end of Project  List**********************

    //******** Save Data***********************

    $scope.SaveData = function () {
        var RequisitionDate = new Date($scope.RequisitionDate.split("/").reverse().join("-"));
        var ConvertedRequisitionDate = (RequisitionDate.getMonth() + 1) + '/' + RequisitionDate.getDate() + '/' + RequisitionDate.getFullYear();

        var ReceiveDate = new Date($scope.ReceiveDate.split("/").reverse().join("-"));
        var ConvertedReceiveDate = (ReceiveDate.getMonth() + 1) + '/' + ReceiveDate.getDate() + '/' + ReceiveDate.getFullYear();

        $scope.MaterialRequisitionDB = {};
        $scope.MaterialRequisitionDB.ProjectNo = $scope.ProjectNo;
        $scope.MaterialRequisitionDB.Status = $scope.Status;
        $scope.MaterialRequisitionDB.Department = $scope.frmMaterialRequisition.Department;
        $scope.MaterialRequisitionDB.RequisitionDate = ConvertedRequisitionDate;
        $scope.MaterialRequisitionDB.ReceiveDate = ConvertedReceiveDate;
        $scope.MaterialRequisitionDB.PreparedBy = $scope.PreparedBy;
        $scope.MaterialRequisitionDB.Remarks = $scope.Remarks;
        $scope.MaterialRequisitionDB.MaterialRequisitionID = $scope.MaterialRequisitionID;

        if ($scope.MaterialRequisitionID == '' || typeof $scope.MaterialRequisitionID == 'undefined') {
            $http({
                method: "post",
                url: MyApp.rootPath + "MaterialRequisition/InsertMaterialRequisition",
                datatype: "json",
                data: { master: $scope.MaterialRequisitionDB, formName: $scope.FormTitle, deptName: $scope.MenuName }
            }).then(function (response) {
                if (response.data.Status == "Yes") {
                    OperationMsg(response.data.Mode);
                    $scope.MaterialRequisitionID = response.data.ID;
                    $scope.btnSaveValue = "Update";
                } else {
                    toastr.error("Failed!");
                }
            });
        } else {
            $http({
                method: "post",
                url: MyApp.rootPath + "MaterialRequisition/UpdateMaterialRequisition",
                datatype: "json",
                data: { master: $scope.MaterialRequisitionDB, formName: $scope.FormTitle, deptName: $scope.MenuName }
            }).then(function (response) {
                if (response.data.Status == "Yes") {
                    OperationMsg(response.data.Mode);
                    $scope.MaterialRequisitionID = response.data.ID;
                    $scope.btnSaveValue = "Update";
                    //$scope.CompanyCode = response.data.Code;
                } else {
                    toastr.error("Failed!");
                }
            });
        }
    };

    $scope.Reset = function () {
        $scope.MaterialRequisitionID = "";
        $scope.ProjectNo = "";
        $scope.GenericStrength = "";
        $scope.DosageForm = "";
        $scope.TherapeuticClass = "";
        $scope.Status = "";
        $scope.RequisitionDate = "";
        $scope.ReceiveDate = "";
        $scope.Remarks = "";
        $scope.btnSaveValue = "Save";
        $scope.gridDocOptions.data = [];
        var fileElement = angular.element('#DocFile');
        angular.element(fileElement).val(null);
        $scope.DocName = "";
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
            var FolderName = 'MaterialRequisition';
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
        if ($scope.MaterialRequisitionID == '' || $scope.MaterialRequisitionID == undefined) {
            toastr.warning("Upload File: No Saved Data Found!");
            return false;
        } else {
            trackNo = $scope.MaterialRequisitionID;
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
                            $scope.GetDocinfo($scope.MaterialRequisitionID);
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
            params: { ProposalNo: $scope.ProjectNo, FormName: "frmMaterialRequisition", TrackNo: TrackNo }
        }).then(function (response) {
            if (response.data.length > 0) {
                //$('#TSDProjectWiseVendorInfoModal').modal('show');
                $scope.gridDocOptions.data = response.data;
            }
        }, function () {
            toastr.warning("Error Occurred");
        });
    }

    //************************end of Docinfo*******************************************//
});