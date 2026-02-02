app.controller("ItemTestingCtrl", function ($scope, $http, $filter) {
    $scope.EventPerm(123);
    $scope.btnSaveValue = "Save";
    $scope.isDisabled = false;
    $scope.isDisable = false;
    var index = null;

    //Project List
    $scope.GetProjectList = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "ItemTesting/GetProjectList",
        }).then(function (response) {
            if (response.data != "") {
                $('#ProjectListModal').modal('show');
                //$scope.ResetData();
                $scope.gridProjectListOptions.data = response.data;
            } else {
                toastr.warning("No Data Found!");
            }
        }, function () {
            toastr.warning("Error Occurred!");
        });
    }
    var columnProjectList = [

        { name: 'ProjectNo', displayName: "Project No", width: 180 },
        { name: 'GenericStrength', displayName: "Generic Name & Strength", width: 500 },
        { name: 'DosageName', displayName: "Dosage Form", width: 200 },
        { name: 'TherapeuticName', displayName: "Therapeutic Class", width: 200 }
    ];
    $scope.gridProjectListOptions = {
        enableFiltering: true,
        enableSorting: true,
        enableColumnResizing: true,
        paginationPageSizes: [8, 16, 24],
        paginationPageSize: 8,
        columnDefs: columnProjectList,
        rowTemplate: rowTemplate()
    };
    function rowTemplate() {
        return '<div ng-dblclick="grid.appScope.rowDblClickProject(row)" >' +
            '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    }
    $scope.rowDblClickProject = function (row) {
        $scope.ResetData();
        $scope.ProjectNo = row.entity.ProjectNo;
        $scope.GenericStrength = row.entity.GenericStrength;
        $scope.DosageForm = row.entity.DosageName;
        $scope.TherapeuticClass = row.entity.TherapeuticName;
        $('#ProjectListModal').modal('hide');
    };

    // ITem List
    $scope.GetItemList = function () {
        $http({
            method: "POST",
            url: MyApp.rootPath + "ItemTesting/GetItemList",
            datatype: "json",
            data: { ProjectNo: $scope.ProjectNo }
        }).then(function (response) {
            if (response.data != "") {
                $('#ItemListModal').modal('show');
                $scope.gridItemListOptions.data = response.data;
            } else {
                toastr.warning("No Data Found!");
            }
        },
            function () {
                toastr.warning("Error Occurred");
            });
    }
    var columnItemList = [
        { name: 'ItemName', displayName: "Item Name", width: 500 },
        { name: 'ItemTypeCode', displayName: "Type code", width: 80, visible: false },
        { name: 'ItemTypeName', displayName: "Item Type", width: 200 },
        { name: 'QAControlNo', displayName: "QA Control No", width: 200 },
    ];
    $scope.gridItemListOptions = {
        enableFiltering: true,
        enableSorting: true,
        paginationPageSizes: [8, 16, 24],
        paginationPageSize: 8,
        enableColumnResizing: true,
        columnDefs: columnItemList,
        rowTemplate: rowItemTemplate(),
        onRegisterApi: function (gridApi) {
            $scope.gridItemListOptions = gridApi;
        }
    };
    function rowItemTemplate() {
        return '<div ng-dblclick="grid.appScope.rowDblClickItem(row)" >' +
            '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    }
    $scope.rowDblClickItem = function (row) {
        $scope.ItemName = row.entity.ItemName;
        $scope.ItemTypeCode = row.entity.ItemTypeCode;
        $scope.ItemTypeName = row.entity.ItemTypeName;
        $scope.QAControlNo = row.entity.QAControlNo;
      
        $scope.uiID = "";
        $scope.ResultShareDate = "";
        $scope.ResultStatus = "";
        $scope.TestedBy = "";
        $scope.StartDate = "";
        $scope.EndDate = "";
        $scope.Remarks = "";
        $scope.gridOptionsParameter.data = [];
        $scope.btnSaveValue = "Save";
        $scope.gridDocOptions.data = [];
        $scope.DocName = "";
        var fileElement = angular.element('#DocFile');
        angular.element(fileElement).val(null);
        $scope.isDisable = false;
        $('#ItemListModal').modal('hide');
    };

    // Test parameter
    var columnListParameter = [
        { name: 'Slno', displayName: "Sl No", width: "10%" },
        { name: 'ParameterName', displayName: "Parameter Name", width: "20%" },
        { name: 'Specification', displayName: "Specification", width: "30%" },
        { name: 'Result', displayName: "Result", width: "20%" },
        {
            name: 'Action ', enableFiltering: false, enableSorting: false, width: "10%",
            cellTemplate: '<button class="btn btn-success btn-sm" ng-click="grid.appScope.editgridOptionsParameter(row)"><i class="fa fa-edit"></i>&nbspEdit</button>'
        },
        {
            name: 'Action', enableFiltering: false, enableSorting: false, width: "10%",
            cellTemplate: '<button class="btn btn-danger btn-sm" ng-click="grid.appScope.deleteGridgridOptionsParameter(row)"><i class="fa fa-remove"></i>&nbspDelete</button>'
        }
    ];
    $scope.gridOptionsParameter = {
        enableCellEdit: false,
        enableFiltering: true,
        enableSorting: true,
        enableColumnResizing: true,
        columnDefs: columnListParameter
        //rowTemplate: rowTemplate()
    };
    $scope.editgridOptionsParameter = function (row) {
        $('#ParameterModal').modal('show');
        $scope.SlnoModal = row.entity.Slno;
        $scope.ParameterNameModal = row.entity.ParameterName;
        $scope.SpecificationModal = row.entity.Specification;
        $scope.ResultModal = row.entity.Result;
        index = $scope.gridOptionsParameter.data.indexOf(row.entity);
    };
    $scope.deleteGridgridOptionsParameter = function (row) {
        index = $scope.gridOptionsParameter.data.indexOf(row.entity);
        $scope.gridOptionsParameter.data.splice(index, 1);
    };
    $scope.ShowDataPopUp = function () {
        $scope.Slno = "";
        $scope.ParameterName = "";
        $scope.Specification = "";
        $scope.Result = "";
        index = null;
        $('#ParameterModal').modal('show');
    }

    $scope.addParameter = function () {
        if (index != null) {
            $scope.gridOptionsParameter.data.splice(index, 1);
        }
        var gridOptionsParameter = $scope.gridOptionsParameter.data;
        var rowCount;
        if ($scope.Slno == '') {
            rowCount = gridOptionsParameter.length;
            if (rowCount == 0) {
                rowCount = 1;
            }
            else {
                var lastNo = parseInt(rowCount) - 1;
                rowCount = rowCount + 1;
            }
        }
        else {
            rowCount = $scope.SlnoModal;
        }

        $scope.gridOptionsParameter.data.push({
            Slno: rowCount,
            ParameterName: $scope.ParameterNameModal,
            Specification: $scope.SpecificationModal,
            Result: $scope.ResultModal
        });
        $scope.ParameterNameModal = "";
        $scope.SpecificationModal = "";
        $scope.ResultModal = "";
        $scope.SlnoModal = "";
        index = null;
        $('#ParameterModal').modal('hide');
    };

    //Save Data
    $scope.SaveData = function () {
        var startDate = new Date($scope.StartDate.split("/").reverse().join("-"));
        var cStartDate = (startDate.getMonth() + 1) + '/' + startDate.getDate() + '/' + startDate.getFullYear();

        if ($scope.EndDate == undefined || $scope.EndDate == "") {
            var cEndDate = '';
        } else {
            var endDate = new Date($scope.EndDate.split("/").reverse().join("-"));
            var cEndDate = (endDate.getMonth() + 1) + '/' + endDate.getDate() + '/' + endDate.getFullYear();
        }

        if ($scope.ResultShareDate == undefined || $scope.ResultShareDate == "") {
            var cResultShareDate = '';
        } else {
            var resultShareDate = new Date($scope.ResultShareDate.split("/").reverse().join("-"));
            var cResultShareDate = (resultShareDate.getMonth() + 1) + '/' + resultShareDate.getDate() + '/' + resultShareDate.getFullYear();
        }

        $scope.mstData = {};
        $scope.mstData.TestingMstID = $scope.uiID;
        $scope.mstData.ProjectNo = $scope.ProjectNo;
        $scope.mstData.QAControlNo = $scope.QAControlNo;
        $scope.mstData.TrialNo = $scope.TrialNo;
        $scope.mstData.ItemTypeCode = $scope.ItemTypeCode;
        $scope.mstData.ItemName = $scope.ItemName;
        $scope.mstData.ResultStatus = $scope.ResultStatus;
        $scope.mstData.ResultShareDate = cResultShareDate;
        $scope.mstData.StartDate = cStartDate;
        $scope.mstData.EndDate = cEndDate;
        $scope.mstData.Remarks = $scope.Remarks;

        var dtlData = $scope.gridOptionsParameter.data;

        if (dtlData != '') {
            $http({
                method: "post",
                url: MyApp.rootPath + "ItemTesting/InsertOrUpdateData",
                datatype: "json",
                data: { Mst: $scope.mstData, Dtl: dtlData, formName: $scope.FormTitle, deptName: $scope.MenuName }
            }).then(function (response) {
                if (response.data.Status == "Yes") {
                    OperationMsg(response.data.Mode);
                    $scope.uiID = response.data.ID;
                    $scope.TrialNo = response.data.TrialNo;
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

    //Search
    $scope.SearchData = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "ItemTesting/SearchData"
        }).then(function (response) {
            if (response.data != "") {
                $('#SearchModal').modal('show');
                $scope.SearchGrid.data = response.data;
            } else {
                toastr.warning("No Data Found!");
            }
        }, function () {
            toastr.warning("Error Occurred!");
        });
    };
    var SearchColumnList = [
        { name: 'TestingMstID', displayName: "ID", visible: false },
        { name: 'Department', displayName: "Department", width: 100 },
        { name: 'ProjectNo', displayName: "Project No", width: 100 },
        { name: 'GenericStrength', displayName: "Generic Name & Strength", width: 300 },
        { name: 'DosageName', displayName: "Dosage Form", width: 100 },
        { name: 'TherapeuticName', displayName: "Therapeutic Classs", width: 300 },
        { name: 'QAControlNo', displayName: "Project No", width: 100 },
        { name: 'TrialNo', displayName: "Trial No", width: 100 },
        { name: 'ItemTypeCode', displayName: "ItemType Code", visible: false },
        { name: 'ItemTypeName', displayName: "ItemType Name", width: 100 },
        { name: 'ItemName', displayName: "ItemName", width: 200 },
        { name: 'ResultShareDate', displayName: "Result Share Date", cellFilter: "FullDateTime", width: 100 },
        { name: 'ResultStatus', displayName: "Result Status", width: 100 },
        { name: 'TestedBy', displayName: "Tested By", visible: false },
        { name: 'StartDate', displayName: "Start Date", cellFilter: "FullDateTime", width: 100 },
        { name: 'EndDate', displayName: "End Date", cellFilter: "FullDateTime", width: 100 },
        { name: 'Remarks', displayName: "Remarks", width: 300 },
        { name: 'DocumentationID', displayName: "DocumentationID", visible: false }
    ];
    $scope.SearchGrid = {
        enableFiltering: true,
        //enableHorizontalScrollbar: true,
        //enableVerticalScrollbar: true,
        enableSorting: true,
        paginationPageSizes: [8, 16, 24],
        paginationPageSize: 8,
        columnDefs: SearchColumnList,
        rowTemplate: SearchRowTemplate(),
        onRegisterApi: function (gridApi) {
            $scope.SearchGrid = gridApi;
        }
    };
    function SearchRowTemplate() {
        return '<div ng-dblclick="grid.appScope.SearchRowDblClick(row)" >' +
            '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    }
    $scope.SearchRowDblClick = function (row) {
        $scope.uiID = row.entity.TestingMstID;
        $scope.ProjectNo = row.entity.ProjectNo;
        $scope.GenericStrength = row.entity.GenericStrength;
        $scope.DosageForm = row.entity.DosageName;
        $scope.TherapeuticClass = row.entity.TherapeuticName;
        $scope.QAControlNo = row.entity.QAControlNo;
        $scope.TrialNo = row.entity.TrialNo;
        $scope.ItemTypeCode = row.entity.ItemTypeCode;
        $scope.ItemTypeName = row.entity.ItemTypeName;
        $scope.ItemName = row.entity.ItemName;
        $scope.ResultShareDate = $filter('FullDateTime')(row.entity.ResultShareDate);
        $scope.ResultStatus = row.entity.ResultStatus;
        $scope.TestedBy = row.entity.TestedBy;
        $scope.StartDate = $filter('FullDateTime')(row.entity.StartDate);
        $scope.EndDate = $filter('FullDateTime')(row.entity.EndDate);
        $scope.Remarks = row.entity.Remarks;
        $scope.btnSaveValue = "Update";
        $scope.GetDocinfo($scope.uiID);
        $('#SearchModal').modal('hide');

        if (row.entity.DocumentationID === "" || row.entity.DocumentationID === undefined || row.entity.DocumentationID === null) {
            $scope.isDisable = false;
            $scope.btnSaveValue = "Update";
        } else {
            $scope.isDisable = true;
            $scope.btnSaveValue = "Save";
        }

        $http({
            method: "POST",
            url: MyApp.rootPath + "ItemTesting/SearchDtl",
            params: { TestingMstID: row.entity.TestingMstID }
        }).then(function (response) {
            if (response.data.length > 0) {
                $scope.gridOptionsParameter.data = response.data;
            }
        }, function () {
            toastr.warning("Error Occurred!");
        });
    };

    //Reset Data
    $scope.ResetData = function () {
        $scope.TestingMstID = "";
        $scope.uiID = "";
        $scope.ProjectNo = "";
        $scope.DosageForm = "";
        $scope.GenericStrength = "";
        $scope.TherapeuticClass = "";
        $scope.SampleReceiveDate = "";
        $scope.QAControlNo = "";
        $scope.TrialNo = "";
        $scope.ItemTypeCode = "";
        $scope.ItemTypeName = "";
        $scope.ItemName = "";
        $scope.ResultShareDate = "";
        $scope.ResultStatus = "";
        $scope.TestedBy = "";
        $scope.StartDate = "";
        $scope.EndDate = "";
        $scope.Remarks = "";
        $scope.gridOptionsParameter.data = [];
        $scope.btnSaveValue = "Save";
        $scope.gridDocOptions.data = [];
        $scope.DocName = "";
        var fileElement = angular.element('#DocFile');
        angular.element(fileElement).val(null);
        $scope.isDisable = false;
    };

    /// Documents upload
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
            var FolderName = 'ItemTesting';
            var FileName = row.entity.FileName;
            var ID = row.entity.ID;
            var ProposalNo = row.entity.PrNo;
            $http({
                method: "POST",
                url: MyApp.rootPath + "Home/DeleteDoc",
                params: { FolderName: FolderName, FileName: FileName, ID: ID, PrNo: ProposalNo }
            }).then(function (response) {
                if (response.data.Message != " ") {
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
        if ($scope.uiID == undefined || $scope.uiID == "") {
            toastr.warning("Upload File: No Saved Data Found!");
            return false;
        } else {
            trackNo = $scope.uiID;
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
                            $scope.GetDocinfo($scope.uiID);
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
            params: {
                PrNo: $scope.ProjectNo, FormName: "frmItemTesting", TrackNo: TrackNo
            }
        }).then(function (response) {
            if (response.data.length > 0) {
                $scope.gridDocOptions.data = response.data;
            }
        }, function () {
            toastr.warning("Error Occurred");
        });
    }
});