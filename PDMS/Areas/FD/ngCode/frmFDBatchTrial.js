app.controller("FDBatchTrialCtrl", function ($scope, $http, $filter) {
    $scope.EventPerm(102);
    $scope.btnSaveValue = "Save";
    $scope.Status = $scope.ActiveSts;
    $scope.PoDate = $.datepicker.formatDate('dd/mm/yy', new Date());
    $scope.testTypeHasError = false;

    var index = "";

    $scope.GetProjectList = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "FDBatchTrial/GetProjectListForFDBatchTrial"
        }).then(function (response) {
            if (response.data.length > 0) {
                $scope.gridAllProjectOptions.data = response.data;
                $('#AllProjectModal').modal('show');
            } else {
                toastr.warning("No Data Found!");
            }
        }, function () {
            toastr.warning("Error Occurred");
        });
    };
    var columnAllProjectList = [

        { name: 'ProjectNo', displayName: "Project No", width: "120" },
        { name: 'GenericStrength', displayName: "Generic & Strength", width: "400" },
        { name: 'DosageName', displayName: "Dosage Form", width: "350" }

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
        $scope.Reset();
        $scope.ProjectNo = row.entity.ProjectNo;
        $scope.GenericStrength = row.entity.GenericStrength;
        $scope.DosageName = row.entity.DosageName;

        //$http({
        //    method: "POST",
        //    url: MyApp.rootPath + "FDBatchTrial/GetPOInfoByRequisitionNo",
        //    datatype: "json",
        //    data: { RequisitionNo: $scope.RequisitionNo }
        //}).then(function (response) {
        //    //$('#RequisitionInfoModal').modal('show');
        //    $scope.gridFDBatchTrialDtlOptions.data = response.data;
        //    //$scope.FinalizeNoPlaceholder = "Please Double Click Here";
        //    // $scope.FinalizeNoClass = "form-white clickable";
        //}, function () {
        //    toastr.warning("Error Occurred!");
        //});

        $('#AllProjectModal').modal('hide');
    };

    $scope.GetFDBatchTrialList = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "FDBatchTrial/GetFDBatchTrialList"
        }).then(function (response) {
            if (response.data.length > 0) {
                $('#FDBatchTrialModal').modal('show');
                $scope.gridFDBatchTrialOptions.data = response.data;
            } else {
                toastr.warning("No Data Found!");
            }
        }, function () {
            toastr.warning("Error Occurred");
        });
    }

    var columnFDBatchTrialList = [

        { name: 'FDBatchTrialID', displayName: "PoMstID", visible: false },
        { name: 'ProjectNo', displayName: "Project No", width: "150" },
        { name: 'GenericStrength', displayName: "Generic & Strength", width: "225" },
        { name: 'DosageName', displayName: "Dosage Form", width: "185" },
        { name: 'TrialNo', displayName: "Trial No", width: "120" },
        { name: 'BatchNo', displayName: "Batch No", width: "120" },
        { name: 'BatchSize', displayName: "Batch Size", width: "120" },
        { name: 'StartDate', displayName: "Start Date", cellFilter: "FullDateTime", width: "185" },
        { name: 'EndDate', displayName: "End Date", cellFilter: "FullDateTime", width: "185" },

        { name: 'TrialDescription', displayName: "Trial Description  ", visible: false },
        { name: 'PhysicalTestStatus', displayName: "Physical Test Status ", visible: false },
        { name: 'ChemicalTestStatus', displayName: "ChemicalTestStatus Agent Name", visible: false },
        { name: 'MicrobiologicalTestStatus', displayName: "MicrobiologicalTestStatus Of Origin ", visible: false },
        { name: 'Status', displayName: "Status  ", width: "150" },
        { name: 'Remarks', displayName: "Remarks ", width: "150" }

    ];

    $scope.gridFDBatchTrialOptions = {
        enableFiltering: true,
        enableSorting: true,
        enableColumnResizing: true,
        paginationPageSizes: [8, 16, 24],
        paginationPageSize: 8,
        columnDefs: columnFDBatchTrialList,
        rowTemplate: rowFDBatchTrialTemplate()
    };
    function rowFDBatchTrialTemplate() {
        return '<div   ng-dblclick="grid.appScope.rowFDBatchTrialDblClickComp(row)" >' +
            '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    }
    $scope.rowFDBatchTrialDblClickComp = function (row) {
        $scope.uiID = row.entity.FDBatchTrialID;
        $scope.ProjectNo = row.entity.ProjectNo;
        $scope.GenericStrength = row.entity.GenericStrength;
        $scope.DosageName = row.entity.DosageName;
        $scope.uiCode = row.entity.TrialNo;
        $scope.BatchNo = row.entity.BatchNo;
        $scope.BatchSize = row.entity.BatchSize;
        $scope.StartDate = $filter('FullDateTime')(row.entity.StartDate);
        $scope.EndDate = $filter('FullDateTime')(row.entity.EndDate);
        $scope.TrialDescription = row.entity.TrialDescription;
        $scope.PhysicalTestStatus = row.entity.PhysicalTestStatus;
        $scope.ChemicalTestStatus = row.entity.ChemicalTestStatus;
        $scope.MicrobiologicalTestStatus = row.entity.MicrobiologicalTestStatus;
        $scope.Status = row.entity.Status;
        $scope.GetDocinfo($scope.uiID);
        $scope.btnSaveValue = "Update";

        $('#FDBatchTrialModal').modal('hide');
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
            params: { PrNo: $scope.ProjectNo, FormName: "frmFDBatchTrial", TrackNo: TrackNo }
        }).then(function (response) {
            if (response.data.length > 0) {
                $scope.gridDocOptions.data = response.data;
            }
        }, function () {
            toastr.warning("Error Occurred");
        });
    }

    $scope.TestTypeValidation = function () {
        if (($scope.PhysicalTestStatus == "NO" || $scope.PhysicalTestStatus === '' || $scope.PhysicalTestStatus === undefined) &&
            ($scope.ChemicalTestStatus == "NO" || $scope.ChemicalTestStatus === '' || $scope.ChemicalTestStatus === undefined) &&
            ($scope.MicrobiologicalTestStatus == "NO" || $scope.MicrobiologicalTestStatus === '' || $scope.MicrobiologicalTestStatus === undefined)) {
            if ($scope.ProjectNo == '' || $scope.ProjectNo == undefined) {
                return false;
            } else {
                $scope.testTypeHasError = true;

                return false;
            }
        } else {
            $scope.testTypeHasError = false;
            return true;
        }
    };

    $scope.SaveData = function () {
        //alert($scope.EndDate);
        if (!$scope.TestTypeValidation()) {
            //$scope.TestTypeValidation = 'has-error';
            toastr.warning("Please select atleast one test type!");
            return false;
        }
        if (!CompareDate($scope.StartDate, $scope.EndDate, "greater")) {
            //toastr.error("Failed!");
            return false;
        }
        var sDate = new Date($scope.StartDate.split("/").reverse().join("-"));
        var startDate = (sDate.getMonth() + 1) + '/' + sDate.getDate() + '/' + sDate.getFullYear();
        var eDate = new Date($scope.EndDate.split("/").reverse().join("-"));
        var endDate = (eDate.getMonth() + 1) + '/' + eDate.getDate() + '/' + eDate.getFullYear();

        $scope.FDBatchTrial = {};
        $scope.FDBatchTrial.FDBatchTrialID = $scope.uiID;
        $scope.FDBatchTrial.TrialNo = $scope.uiCode;
        $scope.FDBatchTrial.ProjectNo = $scope.ProjectNo;
        $scope.FDBatchTrial.BatchNo = $scope.BatchNo;
        $scope.FDBatchTrial.BatchSize = $scope.BatchSize;
        $scope.FDBatchTrial.StartDate = startDate;
        $scope.FDBatchTrial.EndDate = endDate;
        $scope.FDBatchTrial.TrialDescription = $scope.TrialDescription;
        $scope.FDBatchTrial.PhysicalTestStatus = $scope.PhysicalTestStatus;
        $scope.FDBatchTrial.ChemicalTestStatus = $scope.ChemicalTestStatus;
        $scope.FDBatchTrial.MicrobiologicalTestStatus = $scope.MicrobiologicalTestStatus;
        $scope.FDBatchTrial.Status = $scope.Status;

        $http({
            method: "post",
            url: MyApp.rootPath + "FDBatchTrial/InsertOrUpdateFDBatchTrial",
            datatype: "json",
            data: { master: $scope.FDBatchTrial, formName: $scope.FormTitle, deptName: $scope.MenuName }
        }).then(function (response) {
            if (response.data.Status == "Yes") {
                OperationMsg(response.data.Mode);
                $scope.uiID = response.data.ID;
                $scope.uiCode = response.data.Code;
                $scope.btnSaveValue = "Update";
            } else {
                toastr.error("Failed!");
            }
        });
    };
    $scope.Reset = function () {
        //$scope.RequisitionNoPlaceholder = "";
        //$scope.RequisitionNoClass = "";
        $scope.GenericStrength = "";
        $scope.DosageName = "";
        $scope.testTypeHasError = false;
        $scope.btnSaveValue = "Save";
        $scope.uiID = "";
        $scope.uiCode = "";
        $scope.ProjectNo = "";
        $scope.BatchNo = "";
        $scope.BatchSize = "";
        $scope.StartDate = "";
        $scope.EndDate = "";
        $scope.TrialDescription = "";
        $scope.PhysicalTestStatus = "";
        $scope.ChemicalTestStatus = "";
        $scope.MicrobiologicalTestStatus = "";
        $scope.Status = $scope.ActiveSts;
        $scope.gridAllProjectOptions.data = [];
        $scope.gridFDBatchTrialOptions.data = [];
        $scope.gridDocOptions.data = [];
        var fileElement = angular.element('#DocFile');
        angular.element(fileElement).val(null);
        $scope.DocName = "";
    };
});