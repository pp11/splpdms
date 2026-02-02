app.controller("PoPvBatchCtrl", function ($scope, $http, $filter) {
    $scope.EventPerm(95);
    $scope.btnSaveValue = "Save";
    $scope.isDisabled = false;
    var index = null;

    //**************Analytical Method Development************

    $scope.GetPoPvBatchList = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "PoPvBatch/GetPoPvBatchList"
        }).then(function (response) {
            if (response.data != "") {
                $('#PoPvBatchModal').modal('show');
                $scope.gridPoPvBatchOptions.data = response.data;
            } else {
                toastr.warning("No Data Found!");
            }
        },
            function () {
                toastr.warning("Error Occurred");
            });
    }

    var columnPoPvBatchList = [
        { name: 'PoPvBatchID', displayName: "Batch ID", visible: false },
        { name: 'ProjectNo', displayName: "Project No", width: 80 },
        { name: 'GenericStrength', displayName: "Generic & Strength", width: 300 },
        { name: 'DosageName', displayName: "Dosage Form", width: 100 },
        { name: 'TherapeuticName', displayName: "Therapeutic Class", width: 120 },
        { name: 'Type', displayName: "Batch Type", width: 80 },
        { name: 'BatchNo', displayName: "Batch No", width: 100 },
        { name: 'Remarks', displayName: "Remarks", width: 120, visible: false }
    ];

    $scope.gridPoPvBatchOptions = {
        enableFiltering: true,
        //enableHorizontalScrollbar: true,
        //enableVerticalScrollbar: true,
        enableSorting: true,
        paginationPageSizes: [8, 16, 24],
        paginationPageSize: 8,
        enableColumnResizing: true,
        columnDefs: columnPoPvBatchList,
        rowTemplate: rowPoPvBatchTemplate(),
        onRegisterApi: function (gridApi) {
            $scope.gridPoPvBatchOptions = gridApi;
        }
    };

    function rowPoPvBatchTemplate() {
        return '<div ng-dblclick="grid.appScope.rowDblClickPoPvBatch(row)" >' +
            '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    }

    $scope.rowDblClickPoPvBatch = function (row) {
        $scope.ProjectNo = row.entity.ProjectNo;
        $scope.PoPvBatchID = row.entity.PoPvBatchID;
        $scope.Type = row.entity.Type;
        $scope.BatchNo = row.entity.BatchNo;
        $scope.RequisitionDate = $filter('FullDateTime')(row.entity.RequisitionDate);
        $scope.ReceiveDate = $filter('FullDateTime')(row.entity.ReceiveDate);
        $scope.ReleaseDate = $filter('FullDateTime')(row.entity.ReleaseDate);
        $scope.DocumentationDate = $filter('FullDateTime')(row.entity.DocumentationDate);
        $scope.BatchConductionStartDate = $filter('FullDateTime')(row.entity.BatchConductionStartDate);
        $scope.BatchConductionEndDate = $filter('FullDateTime')(row.entity.BatchConductionEndDate);
        $scope.InitialQcEvaluationDate = $filter('FullDateTime')(row.entity.InitialQcEvaluationDate);
        $scope.ReportDate = $filter('FullDateTime')(row.entity.ReportDate);
        $scope.BatchReleaseDate = $filter('FullDateTime')(row.entity.BatchReleaseDate);
        $scope.BatchReleaseDetails = row.entity.BatchReleaseDetails;
        $scope.StabilityInitiationDate = $filter('FullDateTime')(row.entity.StabilityInitiationDate);
        $scope.StabilityCompletionDate = $filter('FullDateTime')(row.entity.StabilityCompletionDate);
        $scope.GenericStrength = row.entity.GenericStrength;
        $scope.DosageForm = row.entity.DosageName;
        $scope.TherapeuticClass = row.entity.TherapeuticName;
        $scope.Remarks = row.entity.Remarks;
        $scope.btnSaveValue = "Update";
        $scope.GetDocinfo($scope.PoPvBatchID);
        $('#PoPvBatchModal').modal('hide');
    };

    //************end of Gap Analysis Search******************

    //*******Project List Detail************

    $scope.GetProjectList = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "PoPvBatch/GetProjectList"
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
        { name: 'ApprovalDate', displayName: "Approval Date", cellFilter: "FullDateTime", width: 100 },
        { name: 'GenericStrength', displayName: "Generic & Strength", width: 400 },
        { name: 'DosageName', displayName: "Dosage Form", width: 120 },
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
        $scope.ProjectNo = row.entity.ProjectNo;
        $scope.GenericStrength = row.entity.GenericStrength;
        $scope.DosageForm = row.entity.DosageName;
        $scope.TherapeuticClass = row.entity.TherapeuticName;
        $('#AllProjectModal').modal('hide');
    };

    //************* end of Project  List**********************

    //******** Save Data***********************

    $scope.SaveData = function () {
        //alert($scope.EndDate);
        var RequisitionDate = new Date($scope.RequisitionDate.split("/").reverse().join("-"));
        var ConvertedRequisitionDate = (RequisitionDate.getMonth() + 1) + '/' + RequisitionDate.getDate() + '/' + RequisitionDate.getFullYear();

        var ReceiveDate = new Date($scope.ReceiveDate.split("/").reverse().join("-"));
        var ConvertedReceiveDate = (ReceiveDate.getMonth() + 1) + '/' + ReceiveDate.getDate() + '/' + ReceiveDate.getFullYear();

        var ReleaseDate = new Date($scope.ReleaseDate.split("/").reverse().join("-"));
        var ConvertedReleaseDate = (ReleaseDate.getMonth() + 1) + '/' + ReleaseDate.getDate() + '/' + ReleaseDate.getFullYear();

        var DocumentationDate = new Date($scope.DocumentationDate.split("/").reverse().join("-"));
        var ConvertedDocumentationDate = (DocumentationDate.getMonth() + 1) + '/' + DocumentationDate.getDate() + '/' + DocumentationDate.getFullYear();

        var startDate = new Date($scope.BatchConductionStartDate.split("/").reverse().join("-"));
        var ConvertedStartDate = (startDate.getMonth() + 1) + '/' + startDate.getDate() + '/' + startDate.getFullYear();

        var endDate = new Date($scope.BatchConductionEndDate.split("/").reverse().join("-"));
        var ConvertedEndDate = (endDate.getMonth() + 1) + '/' + endDate.getDate() + '/' + endDate.getFullYear();

        var qcDate = new Date($scope.InitialQcEvaluationDate.split("/").reverse().join("-"));
        var ConvertedQcDate = (qcDate.getMonth() + 1) + '/' + qcDate.getDate() + '/' + qcDate.getFullYear();

        var ReportDate = new Date($scope.ReportDate.split("/").reverse().join("-"));
        var ConvertedReportDate = (ReportDate.getMonth() + 1) + '/' + ReportDate.getDate() + '/' + ReportDate.getFullYear();

        var batchRealeaseDate = new Date($scope.BatchReleaseDate.split("/").reverse().join("-"));
        var ConvertedbatchRealeaseDate = (batchRealeaseDate.getMonth() + 1) + '/' + batchRealeaseDate.getDate() + '/' + batchRealeaseDate.getFullYear();

        var StabilityInitiationDate = new Date($scope.StabilityInitiationDate.split("/").reverse().join("-"));
        var ConvertedStabilityInitiationDate = (StabilityInitiationDate.getMonth() + 1) + '/' + StabilityInitiationDate.getDate() + '/' + StabilityInitiationDate.getFullYear();

        var StabilityCompletionDate = new Date($scope.StabilityCompletionDate.split("/").reverse().join("-"));
        var ConvertedStabilityCompletionDate = (StabilityCompletionDate.getMonth() + 1) + '/' + StabilityCompletionDate.getDate() + '/' + StabilityCompletionDate.getFullYear();

        $scope.PoPvBatchDB = {};
        $scope.PoPvBatchDB.ProjectNo = $scope.ProjectNo;
        $scope.PoPvBatchDB.Status = $scope.Status;
        $scope.PoPvBatchDB.RequisitionDate = ConvertedRequisitionDate;
        $scope.PoPvBatchDB.ReceiveDate = ConvertedReceiveDate;
        $scope.PoPvBatchDB.ReleaseDate = ConvertedReleaseDate;
        $scope.PoPvBatchDB.DocumentationDate = ConvertedDocumentationDate;
        $scope.PoPvBatchDB.BatchConductionStartDate = ConvertedStartDate;
        $scope.PoPvBatchDB.BatchConductionEndDate = ConvertedEndDate;
        $scope.PoPvBatchDB.InitialQcEvaluationDate = ConvertedQcDate;
        $scope.PoPvBatchDB.ReportDate = ConvertedReportDate;
        $scope.PoPvBatchDB.BatchReleaseDate = ConvertedbatchRealeaseDate;
        $scope.PoPvBatchDB.BatchReleaseDetails = $scope.BatchReleaseDetails;
        $scope.PoPvBatchDB.StabilityInitiationDate = ConvertedStabilityInitiationDate;
        $scope.PoPvBatchDB.StabilityCompletionDate = ConvertedStabilityCompletionDate;
        $scope.PoPvBatchDB.EndDate = ConvertedEndDate;
        $scope.PoPvBatchDB.PreparedBy = $scope.PreparedBy;
        $scope.PoPvBatchDB.Type = $scope.Type;
        $scope.PoPvBatchDB.BatchNo = $scope.BatchNo;
        $scope.PoPvBatchDB.Remarks = $scope.Remarks;
        $scope.PoPvBatchDB.PoPvBatchID = $scope.PoPvBatchID;

        if ($scope.PoPvBatchID == '' || typeof $scope.PoPvBatchID == 'undefined') {
            $http({
                method: "post",
                url: MyApp.rootPath + "PoPvBatch/InsertPoPvBatch",
                datatype: "json",
                data: { master: $scope.PoPvBatchDB, formName: $scope.FormTitle, deptName: $scope.MenuName }
            }).then(function (response) {
                if (response.data.Status == "Yes") {
                    OperationMsg(response.data.Mode);
                    $scope.PoPvBatchID = response.data.ID;
                    $scope.btnSaveValue = "Update";
                } else {
                    toastr.error("Failed!");
                }
            });
        } else {
            $http({
                method: "post",
                url: MyApp.rootPath + "PoPvBatch/UpdatePoPvBatch",
                datatype: "json",
                data: { master: $scope.PoPvBatchDB, formName: $scope.FormTitle, deptName: $scope.MenuName }
            }).then(function (response) {
                if (response.data.Status == "Yes") {
                    OperationMsg(response.data.Mode);
                    $scope.PoPvBatchID = response.data.ID;
                    $scope.btnSaveValue = "Update";
                } else {
                    toastr.error("Failed!");
                }
            });
        }
    };

    $scope.Reset = function () {
        $scope.PoPvBatchID = "";
        $scope.ProjectNo = "";
        $scope.GenericStrength = "";
        $scope.DosageForm = "";
        $scope.TherapeuticClass = "";
        $scope.Type = "";
        $scope.BatchNo = "";
        $scope.RequisitionDate = "";
        $scope.ReceiveDate = "";
        $scope.ReleaseDate = "";
        $scope.DocumentationDate = "";
        $scope.BatchConductionStartDate = "";
        $scope.BatchConductionEndDate = "";
        $scope.InitialQcEvaluationDate = "";
        $scope.ReportDate = "";
        $scope.BatchReleaseDate = "";
        $scope.BatchReleaseDetails = "";
        $scope.StabilityInitiationDate = "";
        $scope.StabilityCompletionDate = "";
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
            var FolderName = 'PoPvBatch';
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
        if ($scope.PoPvBatchID == "" || $scope.PoPvBatchID == "") {
            toastr.warning("Upload File: No Saved Data Found!");
            return false;
        } else {
            trackNo = $scope.PoPvBatchID;
        }
        var DocName = $("#DocName").val();
        if (DocName == null || DocName == "") {
            toastr.warning("Please Enter File Name");
            return false;
        }
        //var prNo = $("#" + MstrID).val();
        var prNo = $scope.PoPvBatchID;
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
            params: { PrNo: $scope.PoPvBatchID, FormName: "frmPoPvBatch", TrackNo: $scope.PoPvBatchID }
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