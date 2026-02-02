app.controller("FpSamplingCtrl", function ($scope, $http, $filter) {
    $scope.EventPerm(111);
    $scope.btnSaveValue = "Save";
    $scope.isDisabled = false;
    var index = null;

    //*******Project List Detail************

    $scope.GetProjectList = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "FpSampling/GetProjectList"
        }).then(function (response) {
            if (response.data != "") {
                $('#AllProjectModal').modal('show');
                //$scope.Reset();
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
        { name: 'GenericStrength', displayName: "Generic & Strength", width: 300 },
        { name: 'DosageName', displayName: "Dosage Form", width: 120 },
        { name: 'TherapeuticName', displayName: "Therapeutic Class", width: 250 }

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
        $('#AllProjectModal').modal('hide');
    };

    //************* end of Project  List**********************

    //************* Batch  Trial List *************************//

    $scope.GetTrialList = function () {
        $http({
            method: "POST",
            url: MyApp.rootPath + "FpSampling/GetTrialList",
            datatype: JSON,
            data: { ProjectNo: $scope.ProjectNo }
        }).then(function (response) {
            if (response.data != "") {
                $('#TrialListModal').modal('show');
                //$scope.Reset();
                $scope.gridTrialListOptions.data = response.data;
            } else {
                toastr.warning("No Data Found!");
            }
        },
            function () {
                toastr.warning("Error Occurred");
            });
    }

    var columnTrialList = [
        { name: 'BatchNo', displayName: "BatchNo", width: 150 },
        { name: 'TrialNo', displayName: "Trial No", width: 150, },
        { name: 'TrialDuration', displayName: "Trial Duration", width: 150, visible: false },
        { name: 'TestReqNo', displayName: "Test Request No", width: 200 },
        { name: 'TestReqDate', displayName: "Test Req Date", width: 200, cellFilter: "FullDateTime" },
        { name: 'TestReqType', displayName: "TestReqType", width: 200 }

    ];

    $scope.gridTrialListOptions = {
        enableFiltering: true,
        //  enableHorizontalScrollbar: true,
        //  enableVerticalScrollbar: true,
        enableSorting: true,
        paginationPageSizes: [8, 16, 24],
        paginationPageSize: 8,
        enableColumnResizing: true,
        columnDefs: columnTrialList,
        rowTemplate: rowTrialTemplate(),
        onRegisterApi: function (gridApi) {
            $scope.gridTrialListOptions = gridApi;
        }
    };

    function rowTrialTemplate() {
        return '<div ng-dblclick="grid.appScope.rowDblClickTrial(row)" >' +
            '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    }

    $scope.rowDblClickTrial = function (row) {
        $scope.BatchNo = row.entity.BatchNo;
        $scope.TrialNo = row.entity.TrialNo;
        $scope.TrialDuration = row.entity.TrialDuration;
        $scope.TestRequestNo = row.entity.TestReqNo;
        $scope.TestRequestDate = $filter('FullDateTime')(row.entity.TestReqDate);
        $scope.TestReqType = row.entity.TestReqType;

        $scope.SamplingID = "";
      
        $scope.SamplingReceiveDate = "";
        $scope.StartTimeModal = "";
        $scope.EndTimeModal = "";
        $scope.Remarks = "";
        $scope.btnSaveValue = "Save";
        $scope.gridDocOptions.data = [];
        $scope.DocName = "";
        var fileElement = angular.element('#DocFile');
        angular.element(fileElement).val(null);
        $scope.btndis = true;



        $('#TrialListModal').modal('hide');
    };

    //************* end of  Batch  Trial List****************//

    //******** Save Data***********************

    $scope.SaveData = function () {
        //alert($scope.EndDate);
        var startDate = new Date($scope.StartTimeModal.split("/").reverse().join("-"));
        var ConvertedStartDate = (startDate.getMonth() + 1) + '/' + startDate.getDate() + '/' + startDate.getFullYear();

        var endDate = new Date($scope.EndTimeModal.split("/").reverse().join("-"));
        var ConvertedEndDate = (endDate.getMonth() + 1) + '/' + endDate.getDate() + '/' + endDate.getFullYear();

        var shareDate = new Date($scope.SamplingReceiveDate.split("/").reverse().join("-"));
        var ConvertedShareDate = (shareDate.getMonth() + 1) + '/' + shareDate.getDate() + '/' + shareDate.getFullYear();

        $scope.FpSamplingDB = {};
        $scope.FpSamplingDB.ProjectNo = $scope.ProjectNo;
        $scope.FpSamplingDB.StartDate = ConvertedStartDate;
        $scope.FpSamplingDB.EndDate = ConvertedEndDate;
        $scope.FpSamplingDB.SamplingNo = $scope.SamplingNo;
        $scope.FpSamplingDB.Remarks = $scope.Remarks;
        $scope.FpSamplingDB.SamplingID = $scope.SamplingID;
        $scope.FpSamplingDB.SamplingReceiveDate = ConvertedShareDate;
        $scope.FpSamplingDB.TrialNo = $scope.TrialNo
        $scope.FpSamplingDB.TestRequestNo = $scope.TestRequestNo;
        $scope.FpSamplingDB.BatchNo = $scope.BatchNo;

        if ($scope.SamplingID == '' || typeof $scope.SamplingID == 'undefined') {
            $http({
                method: "post",
                url: MyApp.rootPath + "FpSampling/InsertFpSampling",
                datatype: "json",
                data: { master: $scope.FpSamplingDB, formName: $scope.FormTitle, deptName: $scope.MenuName }
            }).then(function (response) {
                if (response.data.Status == "Yes") {
                    OperationMsg(response.data.Mode);
                    $scope.SamplingID = response.data.ID;
                    $scope.SamplingNo = response.data.Code;
                    $scope.btnSaveValue = "Update";
                } else {
                    toastr.error("Failed!");
                }
            });
        } else {
            $http({
                method: "post",
                url: MyApp.rootPath + "FpSampling/UpdateFpSampling",
                datatype: "json",
                data: { master: $scope.FpSamplingDB, formName: $scope.FormTitle, deptName: $scope.MenuName }
            }).then(function (response) {
                if (response.data.Status == "Yes") {
                    OperationMsg(response.data.Mode);
                    $scope.SamplingID = response.data.ID;
                    $scope.SamplingNo = response.data.Code;
                    $scope.btnSaveValue = "Update";
                } else {
                    toastr.error("Failed!");
                }
            });
        }
    };

    //***********end Save data***********//

    $scope.Reset = function () {
        $scope.SamplingID = "";
        $scope.ProjectNo = "";
        $scope.GenericStrength = "";
        $scope.DosageForm = "";
        $scope.TherapeuticClass = "";
        $scope.SamplingNo = "";
        $scope.SamplingReceiveDate = "";
        $scope.BatchNo = "";
        $scope.TrialNo = "";
        $scope.TrialDuration = "";
        $scope.TestRequestNo = "";
        $scope.TestRequestDate = "";
        $scope.StartTimeModal = "";
        $scope.EndTimeModal = "";
        $scope.Remarks = "";
        $scope.btnSaveValue = "Save";
        $scope.gridDocOptions.data = [];
        $scope.DocName = "";
        var fileElement = angular.element('#DocFile');
        angular.element(fileElement).val(null);
        $scope.btndis = true;
    };

    //******** search  Item  Analysis ***************//

    $scope.GetFpSamplingList = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "FpSampling/GetFpSamplingList"
        }).then(function (response) {
            if (response.data != "") {
                $('#FpSamplingModal').modal('show');
                $scope.gridFpSamplingOptions.data = response.data;
            } else {
                toastr.warning("No Data Found!");
            }
        },
            function () {
                toastr.warning("Error Occurred");
            });
    }

    var columnSamplingList = [
        { name: 'SamplingID', displayName: "Samp. ID", width: 80, visible: false },
        { name: 'SamplingNo', displayName: "Samp. No", width: 80 },
        { name: 'ProjectNo', displayName: "Project No", width: 80 },
        { name: 'GenericStrength', displayName: "Generic & Strength", width: 250 },
        { name: 'TherapeuticName', displayName: "Therapeutic Class", width: 150 },
        { name: 'BatchNo', displayName: "Batch No", width: 100 },
        { name: 'TrialNo', displayName: "Trial No", width: 100 },
        { name: 'TestRequestNo', displayName: "Test Request No", width: 100 },
        { name: 'StartDate', displayName: "Start Date", cellFilter: "FullDateTime", width: 120, visible: false },
        { name: 'EndDate', displayName: "End Date", cellFilter: "FullDateTime", width: 120, visible: false },
        { name: 'Remarks', displayName: "Remarks", width: 120, visible: false }

    ];

    $scope.gridFpSamplingOptions = {
        enableFiltering: true,
        enableSorting: true,
        paginationPageSizes: [8, 16, 24],
        paginationPageSize: 8,
        enableColumnResizing: true,
        columnDefs: columnSamplingList,
        rowTemplate: rowSamplingTemplate(),
        onRegisterApi: function (gridApi) {
            $scope.gridFpSamplingOptions = gridApi;
        }
    };

    function rowSamplingTemplate() {
        return '<div ng-dblclick="grid.appScope.rowDblClickSampling(row)" >' +
            '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    }

    $scope.rowDblClickSampling = function (row) {
        $scope.SamplingID = row.entity.SamplingID;
        $scope.ProjectNo = row.entity.ProjectNo;
        $scope.GenericStrength = row.entity.GenericStrength;
        $scope.TherapeuticClass = row.entity.TherapeuticName;
        $scope.DosageForm = row.entity.DosageName;
        $scope.StartTimeModal = $filter('FullDateTime')(row.entity.StartDate);
        $scope.EndTimeModal = $filter('FullDateTime')(row.entity.EndDate);
        $scope.SamplingReceiveDate = $filter('FullDateTime')(row.entity.SamplingReceiveDate);
        $scope.BatchNo = row.entity.BatchNo;
        $scope.TrialNo = row.entity.TrialNo;
        $scope.TrialDuration = row.entity.TrialDuration;
        $scope.TestRequestNo = row.entity.TestRequestNo;
        $scope.TestRequestDate = $filter('FullDateTime')(row.entity.TestReqDate);
        $scope.SamplingNo = row.entity.SamplingNo;

        $scope.Remarks = row.entity.Remarks;

        $scope.btnSaveValue = "Update";
        $scope.GetDocinfo($scope.SamplingID);
        $('#FpSamplingModal').modal('hide');
    };

    //*********** end  of search *********************//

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
            var FolderName = 'FpSampling';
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
        if ($scope.SamplingID == "") {
            toastr.warning("Upload File: No Saved Data Found!");
            return false;
        } else {
            trackNo = $scope.SamplingID;
        }
        var DocName = $("#DocName").val();
        if (DocName == null || DocName == "") {
            toastr.warning("Please Enter File Name");
            return false;
        }
        //var prNo = $("#" + MstrID).val();
        var prNo = $scope.SamplingID;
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
            params: { PrNo: $scope.SamplingID, FormName: "frmFpSampling", TrackNo: $scope.SamplingID }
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