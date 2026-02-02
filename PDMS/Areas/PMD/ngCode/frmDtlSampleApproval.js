app.controller("DtlSampleApprovalCtrl", function ($scope, $http, $filter) {
    $scope.EventPerm(121);
    $scope.btnSaveValue = "Save";
    $scope.isDisabled = false;
    var index = null;

    //**************Analytical Method Development************

    $scope.GetDtlSampleApprovalList = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "DtlSampleApproval/GetDtlSampleApprovalList"
        }).then(function (response) {
            if (response.data != "") {
                $('#DtlSampleApprovalModal').modal('show');
                $scope.gridDtlSampleApprovalOptions.data = response.data;
            } else {
                toastr.warning("No Data Found!");
            }
        },
            function () {
                toastr.warning("Error Occurred");
            });
    }

    var columnDtlSampleApprovalList = [
        { name: 'DtlSampleApprovalID', displayName: "DtlSample Approval ID", visible: false },
        { name: 'ProjectNo', displayName: "Project No", width: 80 },
        { name: 'GenericStrength', displayName: "Generic & Strength", width: 250 },
        { name: 'DosageName', displayName: "Dosage Form", width: 100 },
        { name: 'TherapeuticName', displayName: "Therapeutic Class", width: 150 },
        { name: 'ReceiveDate', displayName: "Receive Date", width: 150, cellFilter: "FullDateTime" },
        { name: 'Status', displayName: "Status", width: 100 },
        { name: 'Remarks', displayName: "Remarks", width: 120, visible: false }
    ];

    $scope.gridDtlSampleApprovalOptions = {
        enableFiltering: true,
        enableSorting: true,
        paginationPageSizes: [8, 16, 24],
        paginationPageSize: 8,
        enableColumnResizing: true,
        columnDefs: columnDtlSampleApprovalList,
        rowTemplate: rowDtlSampleApprovalTemplate(),
        onRegisterApi: function (gridApi) {
            $scope.gridDtlSampleApprovalOptions = gridApi;
        }
    };

    function rowDtlSampleApprovalTemplate() {
        return '<div ng-dblclick="grid.appScope.rowDblClickDtlSampleApproval(row)" >' +
            '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    }

    $scope.rowDblClickDtlSampleApproval = function (row) {
        $scope.ProjectNo = row.entity.ProjectNo;
        $scope.GenericStrength = row.entity.GenericStrength;
        $scope.TherapeuticClass = row.entity.TherapeuticName;
        $scope.DosageForm = row.entity.DosageName;
        $scope.DtlSampleApprovalID = row.entity.DtlSampleApprovalID;
        $scope.ReceiveDate = $filter('FullDateTime')(row.entity.ReceiveDate);
        $scope.SendDate = $filter('FullDateTime')(row.entity.SendDate);
        $scope.ProposedToRA = $filter('FullDateTime')(row.entity.ProposedToRA);
        $scope.SubmissionDate = $filter('FullDateTime')(row.entity.SubmissionDate);
        $scope.ApprovalDate = $filter('FullDateTime')(row.entity.ApprovalDate);
        $scope.ExpiryDate = $filter('FullDateTime')(row.entity.ExpiryDate);
        $scope.Status = row.entity.Status;
        $scope.Remarks = row.entity.Remarks;
        $scope.btnSaveValue = "Update";
        $scope.GetDocinfo($scope.DtlSampleApprovalID);
        $('#DtlSampleApprovalModal').modal('hide');
    };

    //************end of Gap Analysis Search******************

    //*******Project List Detail************

    $scope.GetProjectList = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "DtlSampleApproval/GetProjectList"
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
        { name: 'ApprovedDate', displayName: "Approval Date", cellFilter: "FullDateTime", width: 100 },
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
        $scope.SendDate = $filter('FullDateTime')(row.entity.SendDate);
        $('#AllProjectModal').modal('hide');
    };

    //************* end of Project  List**********************

    //******** Save Data***********************

    $scope.SaveData = function () {
        var ReceiveDate = new Date($scope.ReceiveDate.split("/").reverse().join("-"));
        var ConvertedReceiveDate = (ReceiveDate.getMonth() + 1) + '/' + ReceiveDate.getDate() + '/' + ReceiveDate.getFullYear();

        var ProposedToRA = new Date($scope.ProposedToRA.split("/").reverse().join("-"));
        var ConvertedProposedToRA = (ProposedToRA.getMonth() + 1) + '/' + ProposedToRA.getDate() + '/' + ProposedToRA.getFullYear();

        var SubmissionDate = new Date($scope.SubmissionDate.split("/").reverse().join("-"));
        var ConvertedSubmissionDate = (SubmissionDate.getMonth() + 1) + '/' + SubmissionDate.getDate() + '/' + SubmissionDate.getFullYear();

        var ApprovalDate = new Date($scope.ApprovalDate.split("/").reverse().join("-"));
        var ConvertedApprovalDate = (ApprovalDate.getMonth() + 1) + '/' + ApprovalDate.getDate() + '/' + ApprovalDate.getFullYear();

        var ExpiryDate = new Date($scope.ExpiryDate.split("/").reverse().join("-"));
        var ConvertedExpiryDate = (ExpiryDate.getMonth() + 1) + '/' + ExpiryDate.getDate() + '/' + ExpiryDate.getFullYear();

        $scope.DtlSampleApprovalDB = {};
        $scope.DtlSampleApprovalDB.ProjectNo = $scope.ProjectNo;
        $scope.DtlSampleApprovalDB.Department = $scope.frmDtlSampleApproval.Department;
        $scope.DtlSampleApprovalDB.Status = $scope.Status;
        $scope.DtlSampleApprovalDB.ReceiveDate = ConvertedReceiveDate;
        $scope.DtlSampleApprovalDB.ProposedToRA = ConvertedProposedToRA;
        $scope.DtlSampleApprovalDB.SubmissionDate = ConvertedSubmissionDate;
        $scope.DtlSampleApprovalDB.ApprovalDate = ConvertedApprovalDate;
        $scope.DtlSampleApprovalDB.ExpiryDate = ConvertedExpiryDate;
        $scope.DtlSampleApprovalDB.Remarks = $scope.Remarks;
        $scope.DtlSampleApprovalDB.DtlSampleApprovalID = $scope.DtlSampleApprovalID;

        if ($scope.DtlSampleApprovalID == '' || typeof $scope.DtlSampleApprovalID == 'undefined') {
            $http({
                method: "post",
                url: MyApp.rootPath + "DtlSampleApproval/InsertDtlSampleApproval",
                datatype: "json",
                data: { master: $scope.DtlSampleApprovalDB, formName: $scope.FormTitle, deptName: $scope.MenuName }
            }).then(function (response) {
                if (response.data.Status == "Yes") {
                    OperationMsg(response.data.Mode);
                    $scope.DtlSampleApprovalID = response.data.ID;
                    $scope.btnSaveValue = "Update";
                } else {
                    toastr.error("Failed!");
                }
            });
        } else {
            $http({
                method: "post",
                url: MyApp.rootPath + "DtlSampleApproval/UpdateDtlSampleApproval",
                datatype: "json",
                data: { master: $scope.DtlSampleApprovalDB, formName: $scope.FormTitle, deptName: $scope.MenuName }
            }).then(function (response) {
                if (response.data.Status == "Yes") {
                    OperationMsg(response.data.Mode);
                    $scope.DtlSampleApprovalID = response.data.ID;
                    $scope.btnSaveValue = "Update";
                } else {
                    toastr.error("Failed!");
                }
            });
        }
    };

    $scope.Reset = function () {
        $scope.DtlSampleApprovalID = "";
        $scope.ProjectNo = "";
        $scope.GenericStrength = "";
        $scope.DosageForm = "";
        $scope.TherapeuticClass = "";
        $scope.ReceiveDate = "";
        $scope.SendDate = "";
        $scope.ProposedToRA = "";
        $scope.SubmissionDate = "";
        $scope.ApprovalDate = "";
        $scope.ExpiryDate = "";
        $scope.Remarks = "";
        $scope.Status = "";
        $scope.DtlSampleNo = "";
        $scope.btnSaveValue = "Save";
        $scope.gridDocOptions.data = [];
        var fileElement = angular.element('#DocFile');
        angular.element(fileElement).val(null);
        $scope.DocName = "";
    };

    //**************************Docinfo************************************//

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
            var FolderName = 'DtlSampleApproval';
            var FileName = row.entity.FileName;
            var ID = row.entity.ID;
            var PrNo = row.entity.PrNo;
            $http({
                method: "POST",
                url: MyApp.rootPath + "Home/DeleteDoc",
                params: { FolderName: FolderName, FileName: FileName, ID: ID, PrNo: PrNo }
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
        if ($scope.DtlSampleApprovalID == "") {
            toastr.warning("Upload File: No Saved Data Found!");
            return false;
        } else {
            trackNo = $scope.DtlSampleApprovalID;
        }
        var prNo = $scope.DtlSampleApprovalID;

        var DocName = $("#DocName").val();
        if (DocName == null || DocName == "") {
            toastr.warning("Please Enter File Name");
            return false;
        }
        //var prNo = $("#" + MstrID).val();
        var prNo = $scope.DtlSampleApprovalID;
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
                            $scope.GetDocinfo();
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

    $scope.GetDocinfo = function () {
        $scope.gridDocOptions.data = [];
        $http({
            method: "POST",
            url: MyApp.rootPath + "Home/GetDocInfo",
            params: { PrNo: $scope.DtlSampleApprovalID, FormName: "frmDtlSampleApproval", TrackNo: $scope.DtlSampleApprovalID }
        }).then(function (response) {
            if (response.data !== "") {
                $scope.gridDocOptions.data = response.data;
            }
        }, function () {
            toastr.warning("Error Occurred");
        });
    }

    //************************end of Docinfo*******************************************//
});