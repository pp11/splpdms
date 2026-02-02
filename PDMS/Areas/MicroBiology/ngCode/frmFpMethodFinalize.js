app.controller("FpMethodFinalizeCtrl", function ($scope, $http, $filter) {
    $scope.EventPerm(115);
    $scope.btnSaveValue = "Save";
    //$scope.TransferDate = $.datepicker.formatDate('dd/mm/yy', new Date());
    $scope.isDisabled = false;
    var index = null;

    //*******Project List Detail************//

    $scope.GetProjectList = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "FpMethodFinalize/GetProjectList"
        }).then(function (response) {
            if (response.data != "") {
                $('#AllProjectModal').modal('show');
               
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
        { name: 'ApprovedDate', displayName: "Approval Date", cellFilter: "FullDateTime", width: 100 },
        { name: 'GenericStrength', displayName: "Generic & Strength", width: 250 },
        { name: 'DosageName', displayName: "Dosage Form", width: 120 },
        { name: 'TherapeuticName', displayName: "Therapeutic Class", width: 250, visible: false },
        { name: 'SamplingNo', displayName: "Sampling No", width: 100 },
        { name: 'BatchNo', displayName: "Batch No", width: 100 },
        { name: 'TrialNo', displayName: "Trial No", width: 100 }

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
        $scope.Reset();
        $scope.ProjectNo = row.entity.ProjectNo;
        $scope.GenericStrength = row.entity.GenericStrength;
        $scope.DosageForm = row.entity.DosageName;
        $scope.TherapeuticClass = row.entity.TherapeuticName;
        $scope.SamplingNo = row.entity.SamplingNo;
        $scope.SamplingDuration = row.entity.SamplingDuration;
        $scope.BatchNo = row.entity.BatchNo;
        $scope.TrialNo = row.entity.TrialNo;
        $('#AllProjectModal').modal('hide');
    };

    //************* end of Project  List**********************

    //**********Save Data*************//
    $scope.SaveData = function () {
        var startDate = new Date($scope.StartTimeModal.split("/").reverse().join("-"));
        var ConvertedStartDate = (startDate.getMonth() + 1) + '/' + startDate.getDate() + '/' + startDate.getFullYear();

        var endDate = new Date($scope.EndTimeModal.split("/").reverse().join("-"));
        var ConvertedEndDate = (endDate.getMonth() + 1) + '/' + endDate.getDate() + '/' + endDate.getFullYear();

        var transferDate = new Date($scope.TransferDate.split("/").reverse().join("-"));
        var ConvertedTransferDate = (transferDate.getMonth() + 1) + '/' + transferDate.getDate() + '/' + transferDate.getFullYear();

        $scope.FpMethodFinalizeDB = {};
        $scope.FpMethodFinalizeDB.FinalizeID = $scope.FinalizeID;
        $scope.FpMethodFinalizeDB.ProjectNo = $scope.ProjectNo;
        $scope.FpMethodFinalizeDB.BatchNo = $scope.BatchNo;
        $scope.FpMethodFinalizeDB.TrialNo = $scope.TrialNo;
        $scope.FpMethodFinalizeDB.SamplingNo = $scope.SamplingNo;
        $scope.FpMethodFinalizeDB.StartDate = ConvertedStartDate;
        $scope.FpMethodFinalizeDB.EndDate = ConvertedEndDate;
        $scope.FpMethodFinalizeDB.TransferDate = ConvertedTransferDate;
        $scope.FpMethodFinalizeDB.FinalizeStatus = $scope.FinalizeStatus;
        $scope.FpMethodFinalizeDB.ApprovedBy = $scope.ApprovedBy;
        $scope.FpMethodFinalizeDB.ApprovedDate = $scope.ApprovedDate;
        $scope.FpMethodFinalizeDB.Remarks = $scope.Remarks;

        if ($scope.FinalizeID == '' || typeof $scope.FinalizeID == 'undefined') {
            $http({
                method: "post",
                url: MyApp.rootPath + "FpMethodFinalize/InsertFpMethodFinalize",
                datatype: "json",
                data: { master: $scope.FpMethodFinalizeDB, formName: $scope.FormTitle, deptName: $scope.MenuName }
            }).then(function (response) {
                if (response.data.Status == "Yes") {
                    OperationMsg(response.data.Mode);
                    $scope.FinalizeID = response.data.ID;

                    if ($scope.FinalizeStatus == 'Approved') {
                        $scope.ApprovedBy = response.data.Code;
                        $scope.ApprovedDate = response.data.AppDate;
                    }
                } else {
                    toastr.error("Failed!");
                }
            });
        } else {
            $http({
                method: "post",
                url: MyApp.rootPath + "FpMethodFinalize/UpdateFpMethodFinalize",
                datatype: "json",
                data: { master: $scope.FpMethodFinalizeDB, formName: $scope.FormTitle, deptName: $scope.MenuName }
            }).then(function (response) {
                if (response.data.Status == "Yes") {
                    OperationMsg(response.data.Mode);
                    $scope.FinalizeID = response.data.ID;

                    if ($scope.FinalizeStatus == 'Approved') {
                        $scope.ApprovedBy = response.data.Code;
                        $scope.ApprovedDate = response.data.AppDate;
                    }
                } else {
                    toastr.error("Failed!");
                }
            });
        }
    };

    //****************End of Save Data*******************//

    ///*****Reset******///

    $scope.Reset = function () {
        $scope.FinalizeID = "";
        $scope.ProjectNo = "";
        $scope.GenericStrength = "";
        $scope.DosageForm = "";
        $scope.TherapeuticClass = "";
        $scope.SamplingNo = "";
        $scope.SamplingDuration = "";
        $scope.BatchNo = "";
        $scope.TrialNo = "";
        $scope.StartTimeModal = "";
        $scope.EndTimeModal = "";
        $scope.TransferDate = "";
        $scope.ApprovedBy = "";
        $scope.ApprovedDate = "";
        $scope.FinalizeStatus = "";
        $scope.Remarks = "";
        $scope.btnSaveValue = "Save";
        $scope.gridDocOptions.data = [];
        $scope.DocName = "";
        var fileElement = angular.element('#DocFile');
        angular.element(fileElement).val(null);
        $scope.btndis = true;
    };

    //**************Search *******************//

    $scope.GetFpMethodFinalizeList = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "FpMethodFinalize/GetFpMethodFinalizeList"
        }).then(function (response) {
            if (response.data !== "" && response.data.length > 0) {
                $('#FpMethodFinalizeModal').modal('show');
                $scope.gridFpMethodFinalizeOptions.data = response.data;
            } else {
                toastr.warning("No Data Found!");
            }
        }, function () {
            toastr.warning("Error Occurred");
        });
    };

    var columnFDList = [

        { name: 'FinalizeID', visible: false },
        { name: 'ProjectNo', displayName: "Project No", width: "100" },
        { name: 'GenericStrength', displayName: "Generic Strength", width: "250" },
        { name: 'DosageName', displayName: "Dosage Form", width: "100" },
        { name: 'TherapeuticName', displayName: "Therapeutic Class", width: "150" },
        { name: 'SamplingNo', displayName: "Sampling No", width: "100" },
        { name: 'BatchNo', displayName: "Batch No", width: "100" },
        { name: 'TrialNo', displayName: "Trial No", width: "100" },
        { name: 'SamplingDuration', displayName: "Sampling Duration", width: "100", visible: false },
        { name: 'Remarks', displayName: "Remarks", visible: false }
    ];

    $scope.gridFpMethodFinalizeOptions = {
        enableFiltering: true,
        enableSorting: true,
        enableColumnResizing: true,
        columnDefs: columnFDList,
        rowTemplate: rowTemplateSearch()
    };

    function rowTemplateSearch() {
        return '<div ng-class="{ \'grey\':row.entity.ApprovedStatus!=undefiened }" ng-dblclick="grid.appScope.rowDblClickSearch(row)" >' +
            '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    }
    $scope.rowDblClickSearch = function (row) {
        $scope.FinalizeID = row.entity.FinalizeID;
        $scope.ProjectNo = row.entity.ProjectNo;
        $scope.GenericStrength = row.entity.GenericStrength;
        $scope.DosageForm = row.entity.DosageName;
        $scope.TherapeuticClass = row.entity.TherapeuticName;
        $scope.BatchNo = row.entity.BatchNo;
        $scope.TrialNo = row.entity.TrialNo;
        $scope.SamplingNo = row.entity.SamplingNo;
        $scope.SamplingDuration = row.entity.SamplingDuration;
        $scope.StartTimeModal = $filter('FullDateTime')(row.entity.StartDate);
        $scope.EndTimeModal = $filter('FullDateTime')(row.entity.EndDate);
        $scope.TransferDate = $filter('FullDateTime')(row.entity.TransferDate);
        $scope.FinalizeStatus = row.entity.FinalizeStatus;
        $scope.ApprovedBy = row.entity.EmployeeName;
        $scope.ApprovedDate = $filter('FullDateTime')(row.entity.ApprovedDate);
        $scope.Remarks = row.entity.Remarks;
        $scope.GetDocinfo($scope.FinalizeID);
        $('#FpMethodFinalizeModal').modal('hide');
    };

    //****************end of  search****************//

    //*****************Doc Upload***************************//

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
            var FolderName = 'FpMethodFinalize';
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
        if ($scope.FinalizeID == "" || $scope.FinalizeID == undefined) {
            toastr.warning("Upload File: No Saved Data Found!");
            return false;
        } else {
            trackNo = $scope.FinalizeID;
        }
        var DocName = $("#DocName").val();
        if (DocName == null || DocName == "") {
            toastr.warning("Please Enter File Name");
            return false;
        }
        //var prNo = $("#" + MstrID).val();
        var prNo = $scope.FinalizeID;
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
            params: { PrNo: $scope.FinalizeID, FormName: "frmFpMethodFinalize", TrackNo: $scope.FinalizeID }
        }).then(function (response) {
            if (response.data !== "") {
                $scope.gridDocOptions.data = response.data;
            }
        }, function () {
            toastr.warning("Error Occurred");
        });
    }

    //******************End of Doc Upload*******************//
});