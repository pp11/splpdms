app.controller("FpTestingCtrl", function ($scope, $http, $filter) {
    $scope.EventPerm(113);
    $scope.btnSaveValue = "Save";
    $scope.isDisabled = false;
    var index = null;

    //*******Project List Detail************//

    $scope.GetProjectList = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "FpTesting/GetProjectList"
        }).then(function (response) {
            if (response.data != "") {
                $('#AllProjectModal').modal('show');
                // $scope.Reset();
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
        { name: 'DosageName', displayName: "Dosage Form", width: 120, visible: false },
        { name: 'TherapeuticName', displayName: "Therapeutic Class", width: 250, visible: false },
        { name: 'SamplingNo', displayName: "Sampling No", width: 100 },
        { name: 'BatchNo', displayName: "Batch No", width: 100 },
        { name: 'TrialNo', displayName: "Trial No", width: 100 },
        { name: 'TestRequestNo', displayName: "Test Request No", width: 150 }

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
        $scope.TestRequestNo = row.entity.TestRequestNo;
        $scope.TestRequestDate = $filter('FullDateTime')(row.entity.TestReqDate);
        $('#AllProjectModal').modal('hide');
    };

    //************* end of Project  List**********************

    //************ Add Data to  Grid **********************//

    var ParameterDetailsColumnList = [
        { name: 'TestDtlID', visible: false },
        { name: 'TestMstID', visible: false },
        { name: 'SlNo', displayName: "Slno", width: "100" },
        { name: 'ParameterName', displayName: "Parameter Details", width: "250" },
        { name: 'Specification', displayName: "Specification", width: "250" },
        { name: 'Result', displayName: "Result", width: "250" },
        { name: 'Edit Action ', displayName: "Action", enableFiltering: false, width: "100", cellTemplate: '<div style="text-align:center;position: relative;width:100%;padding:2px 2px 2px 5px;"><button class="btn btn-success btn-sm" ng-click="grid.appScope.editItemGrid(row)"><i class="fa fa-edit"></i>&nbspEdit</button></div>' },
        {
            name: 'Delete Action', displayName: "Action", enableFiltering: false, width: "100",
            cellTemplate: '<div style="text-align:center;position: relative;width:100%;padding:2px 2px 2px 5px;"><button class="btn btn-danger btn-sm" ng-click="grid.appScope.deleteItemGrid(row)"><i class="fa fa-remove"></i>&nbspDelete</button></div>'
        }
    ];

    $scope.gridTestParameterOptions = {
        enableFiltering: true,
        enableSorting: true,
        enableColumnResizing: true,
        paginationPageSizes: [8, 16, 24],
        paginationPageSize: 8,
        columnDefs: ParameterDetailsColumnList
    };

    $scope.editItemGrid = function (row) {
        $('#TestParameterModal').modal('show');
        $scope.SlNo = row.entity.SlNo;
        $scope.ParameterName = row.entity.ParameterName;
        $scope.Specification = row.entity.Specification;
        $scope.Result = row.entity.Result;
        index = $scope.gridTestParameterOptions.data.indexOf(row.entity);
    };

    $scope.deleteItemGrid = function (row) {
        index = $scope.gridTestParameterOptions.data.indexOf(row.entity);
        $scope.gridTestParameterOptions.data.splice(index, 1);
    };

    $scope.ShowDataPopUp = function () {
        $scope.SlNo = "";
        $scope.ParameterName = "";
        $scope.Specification = "";
        $scope.Result = "";
        index = null;
        $('#TestParameterModal').modal('show');
    }

    $scope.addRowToItemGrid = function () {
        if (index != null) {
            $scope.gridTestParameterOptions.data.splice(index, 1);
        }

        var gridTestParameterOptions = $scope.gridTestParameterOptions.data;
        var rowCount;

        if ($scope.SlNo == '') {
            rowCount = gridTestParameterOptions.length;

            if (rowCount == 0) {
                rowCount = 1;
            }
            else {
                var lastNo = parseInt(rowCount) - 1;
                //var p = lastNo + 't' + rowCount;
                //alert(p);
                //rowCount = $scope.gridTestParameterOptions.data[lastNo].SlNo;
                rowCount = rowCount + 1;
            }
        }
        else {
            rowCount = $scope.SlNo;
        }

        $scope.gridTestParameterOptions.data.push({
            TestDtlID: "",
            TestMstID: "",
            SlNo: rowCount,
            ParameterName: $scope.ParameterName,
            Specification: $scope.Specification,
            Result: $scope.Result
        });

        $scope.ParameterName = "";
        $scope.Specification = "";
        $scope.Result = "";
        $scope.SlNo = "";
        index = null;
        $('#TestParameterModal').modal('hide');
    };

    //**********Save Data*************//
    $scope.SaveData = function () {
        var startDate = new Date($scope.StartTimeModal.split("/").reverse().join("-"));
        var ConvertedStartDate = (startDate.getMonth() + 1) + '/' + startDate.getDate() + '/' + startDate.getFullYear();

        var endDate = new Date($scope.EndTimeModal.split("/").reverse().join("-"));
        var ConvertedEndDate = (endDate.getMonth() + 1) + '/' + endDate.getDate() + '/' + endDate.getFullYear();

        $scope.FpTestingMst = {};
        $scope.FpTestingMst.TestMstID = $scope.TestMstID;
        $scope.FpTestingMst.ProjectNo = $scope.ProjectNo;
        $scope.FpTestingMst.BatchNo = $scope.BatchNo;
        $scope.FpTestingMst.TrialNo = $scope.TrialNo;
        $scope.FpTestingMst.SamplingNo = $scope.SamplingNo;
        $scope.FpTestingMst.StartDate = ConvertedStartDate;
        $scope.FpTestingMst.EndDate = ConvertedEndDate;
        $scope.FpTestingMst.Remarks = $scope.Remarks;

        var FpTestingDtl = $scope.gridTestParameterOptions.data;

        if (FpTestingDtl != '') {
            $http({
                method: "post",
                url: MyApp.rootPath + "FpTesting/SaveFpTesting",
                datatype: "json",
                data: { mst: $scope.FpTestingMst, dtls: FpTestingDtl, formName: $scope.FormTitle, deptName: $scope.MenuName }
            }).then(function (response) {
                if (response.data.Status === "Yes") {
                    OperationMsg(response.data.Mode);
                    $scope.TestMstID = response.data.ID;
                    $scope.btnSaveValue = "Update";
                    $scope.isDisabled = true;
                } else {
                    toastr.error("Failed!");
                }
            });
        } else {
            toastr.error("Please enter details data!");
        }
    };

    //****************End of Save Data*******************//

    ///*****Reset******///

    $scope.Reset = function () {
        $scope.TestMstID = "";
        $scope.ProjectNo = "";
        $scope.GenericStrength = "";
        $scope.DosageForm = "";
        $scope.TherapeuticClass = "";
        $scope.SamplingNo = "";
        $scope.SamplingDuration = "";
        $scope.BatchNo = "";
        $scope.TrialNo = "";
        $scope.TestRequestNo = "";
        $scope.TestRequestDate = "";
        $scope.StartTimeModal = "";
        $scope.EndTimeModal = "";
        $scope.Remarks = "";
        $scope.btnSaveValue = "Save";
        $scope.gridTestParameterOptions.data = [];
        $scope.gridDocOptions.data = [];
        $scope.DocName = "";
        var fileElement = angular.element('#DocFile');
        angular.element(fileElement).val(null);
        $scope.btndis = true;
    };

    //**************Search *******************//

    $scope.GetFpTestingMstList = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "FpTesting/GetFpTestingMstList"
        }).then(function (response) {
            if (response.data !== "" && response.data.length > 0) {
                $('#FpTestingModal').modal('show');
                $scope.gridFpTestingOptions.data = response.data;
            } else {
                toastr.warning("No Data Found!");
            }
        }, function () {
            toastr.warning("Error Occurred");
        });
    };

    var columnFDList = [

        { name: 'TestMstID', visible: false },
        { name: 'ProjectNo', displayName: "Project No", width: "80" },
        { name: 'GenericStrength', displayName: "Generic Strength", width: "250" },
        { name: 'DosageForm', displayName: "Dosage Form", width: "100" },
        { name: 'TherapeuticClass', displayName: "Therapeutic Class", width: "200" },
        { name: 'SamplingNo', displayName: "Sampling No", width: "100" },
        { name: 'BatchNo', displayName: "Batch No", width: "80" },
        { name: 'TrialNo', displayName: "Trial No", width: "80" },
        { name: 'SamplingDuration', displayName: "Sampling Duration", width: "100", visible: false },
        { name: 'Remarks', displayName: "Remarks", visible: false }
    ];

    $scope.gridFpTestingOptions = {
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
        $scope.TestMstID = row.entity.TestMstID;
        $scope.ProjectNo = row.entity.ProjectNo;
        $scope.GenericStrength = row.entity.GenericStrength;
        $scope.DosageForm = row.entity.DosageForm;
        $scope.TherapeuticClass = row.entity.TherapeuticClass;
        $scope.BatchNo = row.entity.BatchNo;
        $scope.TrialNo = row.entity.TrialNo;
        $scope.TestRequestNo = row.entity.TestRequestNo;
        $scope.TestRequestDate = $filter('FullDateTime')(row.entity.TestReqDate);
        $scope.SamplingNo = row.entity.SamplingNo;
        $scope.SamplingDuration = row.entity.SamplingDuration;
        $scope.StartTimeModal = $filter('FullDateTime')(row.entity.StartDate);
        $scope.EndTimeModal = $filter('FullDateTime')(row.entity.EndDate);
        $scope.Remarks = row.entity.Remarks;
        $scope.GetFpTestingDtlList();
        $scope.GetDocinfo($scope.TestMstID);
        $('#FpTestingModal').modal('hide');
    };

    $scope.GetFpTestingDtlList = function () {
        $http({
            method: "POST",
            url: MyApp.rootPath + "FpTesting/GetFpTestingDtlList",
            data: { mstId: $scope.TestMstID }
        }).then(function (response) {
            if (response.data !== "" && response.data.length > 0) {
                $scope.gridTestParameterOptions.data = response.data;
            } else {
                toastr.warning("No Data Found!");
            }
        }, function () {
            toastr.warning("Error Occurred");
        });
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
            var FolderName = 'FpTesting';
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
        if ($scope.TestMstID == "" || $scope.TestMstID ==undefined) {
            toastr.warning("Upload File: No Saved Data Found!");
            return false;
        } else {
            trackNo = $scope.TestMstID;
        }
        var DocName = $("#DocName").val();
        if (DocName == null || DocName == "") {
            toastr.warning("Please Enter File Name");
            return false;
        }
        //var prNo = $("#" + MstrID).val();
        var prNo = $scope.TestMstID;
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
            params: { PrNo: $scope.TestMstID, FormName: "frmFpTesting", TrackNo: $scope.TestMstID }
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