app.controller("ReportingQaCtrl", function ($scope, $http, $filter) {
    $scope.EventPerm(103);
    $scope.btnSaveValue = "Save";
    $scope.isDisabled = false;
    var index = null;

    //Project List
    $scope.GetProjectList = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "ReportingQa/GetProjectList",
        }).then(function (response) {
            if (response.data != "") {
                $('#ProjectListModal').modal('show');
                $scope.gridProjectListOptions.data = response.data;
            } else {
                toastr.warning("No Data Found!");
            }
        }, function () {
            toastr.warning("Error Occurred!");
        });
    }
    var columnProjectList = [

        { name: 'Department', displayName: "Department", width: 100 },
        { name: 'ProjectNo', displayName: "Project No", width: 180 },
        { name: 'GenericStrength', displayName: "Generic Name & Strength", width: 500 },
        { name: 'DosageName', displayName: "Dosage Form", width: 200 },
        { name: 'TherapeuticName', displayName: "TherapeuticName", width: 200 }
    ];
    $scope.gridProjectListOptions = {
        enableFiltering: true,
        enableSorting: true,
        paginationPageSizes: [8, 16, 24],
        paginationPageSize: 8,
        enableColumnResizing: true,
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
        $scope.TherapeuticName = row.entity.TherapeuticName;
        $('#ProjectListModal').modal('hide');
    };

    //Item List
    $scope.GetItemList = function () {
        $http({
            method: "POST",
            url: MyApp.rootPath + "ReportingQa/GetItemList",
            data: { ProjectNo: $scope.ProjectNo }
        }).then(function (response) {
            if (response.data.length > 0) {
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
        { name: 'Department', displayName: "Department", width: 100 },
        { name: 'ProjectNo', displayName: "Project No", width: 80 },
        { name: 'ItemName', displayName: "Item Name", width: 150 },
        { name: 'ItemTypeCode', displayName: "Type code", visible: false },
        { name: 'ItemTypeName', displayName: "Item Type", width: 80 },
        { name: 'QAControlNo', displayName: "QA Control No", width: 50 },
        { name: 'ManufacturerName', displayName: "Manufacturer", width: 200 },
        { name: 'SupplierName', displayName: "Supplier", width: 200 },
        { name: 'LocalAgentName', displayName: "Local Agent", width: 200 }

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
        $scope.ManufacturerName = row.entity.ManufacturerName;
        $scope.SupplierName = row.entity.SupplierName;
        $scope.LocalAgentName = row.entity.LocalAgentName;
        $scope.QAReportDate = "";
        $scope.Remarks = "";
        $scope.uiID = "";
        $scope.btnSaveValue = "Save";
        $('#ItemListModal').modal('hide');
    };

    ////Save Data
    $scope.SaveData = function () {
        var cQAReportDate = '';
        if ($scope.QAReportDate == undefined || $scope.QAReportDate == "") {
             cQAReportDate = '';
        } else {
            var qaReportDate = new Date($scope.QAReportDate.split("/").reverse().join("-"));
             cQAReportDate = (qaReportDate.getMonth() + 1) + '/' + qaReportDate.getDate() + '/' + qaReportDate.getFullYear();
        }

        $scope.SaveDb = {};
        $scope.SaveDb.ID = $scope.uiID;
        $scope.SaveDb.ProjectNo = $scope.ProjectNo;
        $scope.SaveDb.ItemTypeCode = $scope.ItemTypeCode;
        $scope.SaveDb.ItemName = $scope.ItemName;
        $scope.SaveDb.QAControlNo = $scope.QAControlNo;
        $scope.SaveDb.Remarks = $scope.Remarks;
        $scope.SaveDb.QAReportDate = cQAReportDate;

        if ($scope.uiID == '' || typeof $scope.uiID == 'undefined') {
            $http({
                method: "post",
                url: MyApp.rootPath + "ReportingQa/InsertData",
                datatype: "json",
                data: { master: $scope.SaveDb, formName: $scope.FormTitle, deptName: $scope.MenuName }
            }).then(function (response) {
                if (response.data.Status == "Yes") {
                    OperationMsg(response.data.Mode);
                    $scope.uiID = response.data.ID;
                    $scope.btnSaveValue = 'Update';
                } else {
                    toastr.error("Failed!");
                }
            });
        } else {
            $http({
                method: "post",
                url: MyApp.rootPath + "ReportingQa/UpdateData",
                datatype: "json",
                data: { master: $scope.SaveDb, formName: $scope.FormTitle, deptName: $scope.MenuName }
            }).then(function (response) {
                if (response.data.Status == "Yes") {
                    OperationMsg(response.data.Mode);
                    $scope.uiID = response.data.ID;
                } else {
                    toastr.error("Failed!");
                }
            });
        }
    };

    ////Search Data
    $scope.SearchData = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "ReportingQa/SearchData"
        }).then(function (response) {
            if (response.data != "") {
                $('#SearchModal').modal('toggle');
                $scope.SearchGrid.data = response.data;
            } else {
                toastr.warning("No Data Found!");
            }
        }, function () {
            toastr.warning("Error Occurred!");
        });
    };
    var SearchColumnList = [
        { name: 'ID', displayName: "ID", visible: false },
        { name: 'Department', displayName: "Department", width: 100 },
        { name: 'ProjectNo', displayName: "Project No", width: 50 },
        { name: 'GenericStrength', displayName: "Generic Name & Strength", width: 200 },
        { name: 'DosageName', displayName: "Dosage Form", width: 70 },
        { name: 'TherapeuticName', displayName: "Therapeutic Class", width: 100 },
        { name: 'ItemTypeCode', displayName: "Item Type Code", visible: false },
        { name: 'ItemTypeName', displayName: "Item Type Name", width: 70 },
        { name: 'ItemName', displayName: "Item Name", width: 100 },
        { name: 'QAControlNo', displayName: "QA Control No", width: 70 },
        { name: 'QAReportDate', displayName: "QA Report Date", cellFilter: "FullDateTime", width: 90 },
        { name: 'ManufacturerName', displayName: "Manufacturer Name", width: 150 },
        { name: 'SupplierName', displayName: "Supplier Name", width: 150 },
        { name: 'LocalAgentName', displayName: "Local Agent Name", width: 150 },
        { name: 'Remarks', displayName: "Remarks", width: 300 },
        { name: 'ReportedBy', displayName: "Reported rBy", visible: false },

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
        $scope.uiID = row.entity.ID;
        $scope.ProjectNo = row.entity.ProjectNo;
        $scope.GenericStrength = row.entity.GenericStrength;
        $scope.DosageForm = row.entity.DosageName;
        $scope.TherapeuticName = row.entity.TherapeuticName;

        $scope.ItemTypeCode = row.entity.ItemTypeCode;
        $scope.ItemTypeName = row.entity.ItemTypeName;
        $scope.ItemName = row.entity.ItemName;
        $scope.QAControlNo = row.entity.QAControlNo;
        $scope.Remarks = row.entity.Remarks;
        $scope.TransferBy = row.entity.TransferBy;

        $scope.QAReportDate = $filter('FullDateTime')(row.entity.QAReportDate);

        $scope.ManufacturerName = row.entity.ManufacturerName;
        $scope.SupplierName = row.entity.SupplierName;
        $scope.LocalAgentName = row.entity.LocalAgentName;

        $scope.btnSaveValue = "Update";
        $scope.GetDocinfo($scope.uiID);
        $('#SearchModal').modal('hide');
    };

    ////Docouments Load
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
            var FolderName = 'ReportingQa';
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
        var fileUpload = $("#DocFile").get(0);
        var files = fileUpload.files;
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
                PrNo: $scope.ProjectNo, FormName: "frmReportingQa", TrackNo: TrackNo
            }
        }).then(function (response) {
            if (response.data.length > 0) {
                $scope.gridDocOptions.data = response.data;
            }
        }, function () {
            toastr.warning("Error Occurred");
        });
    }

    ////Reset Data
    $scope.ResetData = function () {
        $scope.ID = "";
        $scope.uiID = "";
        $scope.ProjectNo = "";
        $scope.DosageForm = "";
        $scope.GenericStrength = "";
        $scope.TherapeuticName = "";
        $scope.ItemName = "";
        $scope.ItemTypeCode = "";
        $scope.ItemTypeName = "";
        $scope.ManufacturerName = "";
        $scope.QAControlNo = "";
        $scope.SupplierName = "";
        $scope.LocalAgentName = "";
        $scope.QAReportDate = "";
        $scope.Remarks = "";
        $scope.btnSaveValue = "Save";
        $scope.gridDocOptions.data = [];
        var fileElement = angular.element('#DocFile');
        angular.element(fileElement).val(null);
        $scope.DocName = "";
    };
});