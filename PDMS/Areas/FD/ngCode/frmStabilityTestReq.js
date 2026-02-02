app.controller("StabilityTestReqCtrl", function ($scope, $http, $filter) {
    $scope.EventPerm(81);
    $scope.btnSaveValue = "Save";
    $scope.isDisabled = false;
    $scope.TestReqDate = $.datepicker.formatDate('dd/mm/yy', new Date());
    var index = null;

    //*******Project List Detail************

    $scope.GetProjectList = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "StabilityTestReq/GetProjectList"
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
        // enableHorizontalScrollbar: true,
        // enableVerticalScrollbar: true,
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

        $http({
            method: "POST",
            url: MyApp.rootPath + "StabilityTestReq/GetBatchList",
            datatype: "json",
            data: { ProjectNo: $scope.ProjectNo }
        }).then(function (response) {
            $scope.VW_ProjectStabilityBatchList = response.data;
            $scope.BatchSize = $scope.frmStabilityTestReq.BatchList.BatchSize;
        }, function () {
            toastr.warning("Error Occurred!");
        });
    };

    //************* end of Project  List**********************

    $scope.Reset = function () {
        $scope.StabilityTestReqMstID = "";
        $scope.ProjectNo = "";
        $scope.GenericStrength = "";
        $scope.DosageForm = "";
        $scope.TherapeuticClass = "";
        $scope.BatchNo = "";
        $scope.BatchSize = "";
        $scope.TestReqNo = "";
        $scope.SampleDetails = "";
        $scope.SampleQty = "";
        $scope.UnitMeasure = "";
        $scope.StartTimeModal = "";
        $scope.EndTimeModal = "";
        $scope.Remarks = "";
        $scope.btnSaveValue = "Save";
        $scope.frmStabilityTestReq.BatchList = "";
        $scope.gridTestParameterOptions.data = [];
        $scope.SlNo = "";
        $scope.ParameterName = "";
        $scope.TestReqDate = $.datepicker.formatDate('dd/mm/yy', new Date());
        $scope.DocName = "";
        $scope.DocFile = "";
        $scope.gridDocOptions.data = [];
        var fileElement = angular.element('#DocFile');
        angular.element(fileElement).val(null);
        $scope.DocName = "";
    };

    ////**********dtl grid *************

    var ParameterDetailsColumnList = [
        { name: 'StabilityTestReqDtlID', visible: false },
        { name: 'StabilityTestReqMstID', visible: false },
        { name: 'SlNo', displayName: "Slno", width: "100" },
        { name: 'ParameterName', displayName: "Parameter Details", width: "500" },
        { name: 'Edit Action ', displayName: "Action", enableFiltering: false, width: "250", cellTemplate: '<div style="text-align:center;position: relative;width:100%;padding:2px 2px 2px 5px;"><button class="btn btn-success btn-sm" ng-click="grid.appScope.editItemGrid(row)"><i class="fa fa-edit"></i>&nbspEdit</button></div>' },
        {
            name: 'Delete Action', displayName: "Action", enableFiltering: false, width: "250",
            cellTemplate: '<div style="text-align:center;position: relative;width:100%;padding:2px 2px 2px 5px;"><button class="btn btn-danger btn-sm" ng-click="grid.appScope.deleteItemGrid(row)"><i class="fa fa-remove"></i>&nbspDelete</button></div>'
        }
    ];

    $scope.gridTestParameterOptions = {
        enableFiltering: true,
        enableSorting: true,
        //  enableHorizontalScrollbar: true,
        //  enableVerticalScrollbar: true,
        enableColumnResizing: true,
        columnDefs: ParameterDetailsColumnList
    };

    $scope.editItemGrid = function (row) {
        $('#TestParameterModal').modal('show');
        $scope.SlNo = row.entity.SlNo;
        $scope.ParameterName = row.entity.ParameterName;
        index = $scope.gridTestParameterOptions.data.indexOf(row.entity);
    };

    $scope.deleteItemGrid = function (row) {
        index = $scope.gridTestParameterOptions.data.indexOf(row.entity);
        $scope.gridTestParameterOptions.data.splice(index, 1);
    };

    $scope.ShowDataPopUp = function () {
        $scope.SlNo = "";
        $scope.ParameterName = "";
        index = null;
        $('#TestParameterModal').modal('show');
    }

    $scope.addRowToItemGrid = function () {
        if (index != null) {
            $scope.gridTestParameterOptions.data.splice(index, 1);
        }

        //$http({
        //    method: "POST",
        //    url: MyApp.rootPath + "StabilityTestReq/GetSlNo",
        //    datatype: "json",
        //    data: { mstId: $scope.StabilityTestReqMstID }
        //}).then(function (response) {
        //    $scope.SlNo = response.data.Code;

        //});

        var gridTestParameterOptions = $scope.gridTestParameterOptions.data;
        rowCount = gridTestParameterOptions.length;

        if (rowCount == 0) {
            rowCount = 1;
        }
        else {
            var lastNo = parseInt(rowCount) - 1;
            rowCount = $scope.gridTestParameterOptions.data[lastNo].SlNo;
            rowCount = rowCount + 1;
        }

        $scope.gridTestParameterOptions.data.push({
            StabilityTestReqDtlID: "",
            StabilityTestReqMstID: "",
            SlNo: rowCount,
            ParameterName: $scope.ParameterName
        });

        $scope.ParameterName = "";
        $scope.SlNo = "";
        index = null;
        $('#TestParameterModal').modal('hide');
    };

    //************FIND Batch No *******************//

    $scope.GetBatchList = function () {
        $scope.BatchSize = $scope.frmStabilityTestReq.BatchList.BatchSize;
    }

    //********** END Batch no*******************//

    //****************save data*********************//

    $scope.SaveData = function () {
        $scope.StabilityTestReqMst = {};
        $scope.StabilityTestReqMst.StabilityTestReqMstID = $scope.StabilityTestReqMstID;
        $scope.StabilityTestReqMst.ProjectNo = $scope.ProjectNo;
        $scope.StabilityTestReqMst.BatchNo = $scope.frmStabilityTestReq.BatchList.BatchNo;
        $scope.StabilityTestReqMst.BatchSize = $scope.BatchSize;
        $scope.StabilityTestReqMst.TestReqNo = $scope.TestReqNo;
        $scope.StabilityTestReqMst.TestReqDate = $scope.TestReqDate;
        $scope.StabilityTestReqMst.SampleDetails = $scope.SampleDetails;
        $scope.StabilityTestReqMst.SampleQty = $scope.SampleQty;
        $scope.StabilityTestReqMst.UnitMeasure = $scope.UnitMeasure;
        $scope.StabilityTestReqMst.Remarks = $scope.Remarks;

        var StabilityTestReqDtl = $scope.gridTestParameterOptions.data;

        if (StabilityTestReqDtl != '') {
            $http({
                method: "post",
                url: MyApp.rootPath + "StabilityTestReq/SaveStabilityTestReq",
                datatype: "json",
                data: { mst: $scope.StabilityTestReqMst, dtls: StabilityTestReqDtl, formName: $scope.FormTitle, deptName: $scope.MenuName }
            }).then(function (response) {
                if (response.data.Status === "Yes") {
                    OperationMsg(response.data.Mode);
                    $scope.TestReqNo = response.data.Code;
                    $scope.StabilityTestReqMstID = response.data.ID;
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

    $scope.GetStabilityTestReqMstList = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "StabilityTestReq/GetStabilityTestReqMstList"
        }).then(function (response) {
            if (response.data !== "" && response.data.length > 0) {
                $('#StabilityTestReqModal').modal('show');
                $scope.gridStabilityTestReqOptions.data = response.data;
            } else {
                toastr.warning("No Data Found!");
            }
        }, function () {
            toastr.warning("Error Occurred");
        });
    };

    var columnFDList = [

        { name: 'StabilityTestReqMstID', visible: false },
        { name: 'TestReqNo', displayName: "Test Req No", width: "100" },
        { name: 'TestReqDate', displayName: "Test Req Date", cellFilter: "FullDateTime", width: "100" },
        { name: 'ProjectNo', displayName: "Project No", width: "100" },
        { name: 'GenericStrength', displayName: "Generic Strength", width: "350" },
        { name: 'DosageForm', displayName: "Dosage Form", width: "100" },
        { name: 'TherapeuticClass', displayName: "Therapeutic Class", width: "200" },
        { name: 'BatchNo', displayName: "BatchNo", width: "120" },
        { name: 'BatchSize', displayName: "BatchSize", width: "120" },
        { name: 'SampleDetails', displayName: "SampleDetails", width: "300", visible: false },
        { name: 'SampleQty', displayName: "SampleQty", width: "100", visible: false },
        { name: 'UnitMeasure', displayName: "UnitMeasure", width: "100", visible: false },
        { name: 'Remarks', displayName: "Remarks", visible: false },

    ];

    $scope.gridStabilityTestReqOptions = {
        enableFiltering: true,
        enableSorting: true,
        // enableHorizontalScrollbar: true,
        // enableVerticalScrollbar: true,
        paginationPageSizes: [8, 16, 24],
        paginationPageSize: 8,
        enableColumnResizing: true,
        columnDefs: columnFDList,
        rowTemplate: rowTemplateSearch()
    };

    function rowTemplateSearch() {
        return '<div ng-class="{ \'grey\':row.entity.ApprovedStatus!=undefiened }" ng-dblclick="grid.appScope.rowDblClickCompSearch(row)" >' +
            '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    }
    $scope.rowDblClickCompSearch = function (row) {
        $scope.btnSaveValue = "Update";
        $scope.StabilityTestReqMstID = row.entity.StabilityTestReqMstID;
        $scope.ProjectNo = row.entity.ProjectNo;
        $scope.GenericStrength = row.entity.GenericStrength;
        $scope.DosageForm = row.entity.DosageForm;
        $scope.TherapeuticClass = row.entity.TherapeuticClass;
        $scope.frmStabilityTestReq.BatchList = row.entity;
        $scope.BatchSize = row.entity.BatchSize;
        $scope.TestReqNo = row.entity.TestReqNo;
        $scope.TestReqDate = $filter('FullDateTime')(row.entity.TestReqDate);
        // $scope.TestReqDate = row.entity.TestReqDate;
        $scope.SampleDetails = row.entity.SampleDetails;
        $scope.SampleQty = row.entity.SampleQty;
        $scope.UnitMeasure = row.entity.UnitMeasure;
        $scope.Remarks = row.entity.Remarks;
        $scope.GetStabilityTestReqDtlList();
        $scope.GetDocinfo($scope.StabilityTestReqMstID);
        $scope.btnSaveValue = "Update";
        $('#StabilityTestReqModal').modal('hide');
    };

    $scope.GetStabilityTestReqDtlList = function () {
        $http({
            method: "POST",
            url: MyApp.rootPath + "StabilityTestReq/GetStabilityTestReqDtlList",
            data: { mstId: $scope.StabilityTestReqMstID }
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
            var FolderName = 'StabilityTestReq';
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
        if ($scope.StabilityTestReqMstID == "" || $scope.StabilityTestReqMstID == undefined) {
            toastr.warning("Upload File: No Saved Data Found!");
            return false;
        } else {
            trackNo = $scope.StabilityTestReqMstID;
        }
        var prNo = $scope.StabilityTestReqMstID;
        var DocName = $("#DocName").val();
        if (DocName == null || DocName == "") {
            toastr.warning("Please Enter File Name");
            return false;
        }
        //var prNo = $("#" + MstrID).val();
        var prNo = $scope.StabilityTestReqMstID;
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
                            $scope.GetDocinfo($scope.StabilityTestReqMstID);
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
            params: { PrNo: $scope.StabilityTestReqMstID, FormName: "frmStabilityTestReq", TrackNo: $scope.StabilityTestReqMstID }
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