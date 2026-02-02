app.controller("myCtrl",
    function ($scope, $http, $filter) {
        $scope.EventPerm(116);
        $scope.btnSaveValue = "Save";

        //*****************************Loading Project List*******************************//

        $scope.GetProjectList = function () {
            $http({
                method: "GET",
                url: MyApp.rootPath + "QAResultCheck/GetProjectList"
            }).then(function (response) {
                if (response.data !== "" && response.data.length > 0) {
                    $('#ProjectListModal').modal('show');
                    $scope.gridProposalListOptions.data = response.data;
                } else {
                    toastr.warning("No Data Found!");
                }
            },
                function () {
                    toastr.warning("Error Occurred");
                });
        };

        var columnProjectList = [
            { name: 'Department', displayName: "Department", width: "100" },
            { name: 'ProjectNo', displayName: "Project No", width: "120" },
            { name: 'GenericStrength', displayName: "Generic Strength", width: "220" },
            { name: 'DosageName', displayName: "Dosage Form", width: "150" },
            { name: 'QAControlNo', displayName: "QA Control No", width: "120" },
            { name: 'ItemTypeCode', visible: false },
            { name: 'ItemName', displayName: "Item Name", width: "180" },
            { name: 'Result', visible: false },
            { name: 'QAShareDate', visible: false },
            { name: 'ItemTypeName', displayName: "Item Type", width: "90" },
            { name: 'ManufacturerName', visible: false },
            { name: 'SupplierName', visible: false },
            { name: 'LocalAgentName', visible: false },
            { name: 'BatchNo', visible: false }
        ];

        $scope.gridProposalListOptions = {
            enableFiltering: true,
            enableSorting: true,
            enableColumnResizing: true,
            columnDefs: columnProjectList,
            rowTemplate: rowTemplate()
        };

        function rowTemplate() {
            return '<div ng-class="{ \'grey\':row.entity.ApprovedStatus!=undefiened }" ng-dblclick="grid.appScope.rowDblClickComp(row)" >' +
                '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
        }

        $scope.rowDblClickComp = function (row) {
            $scope.Reset();
            $scope.ProjectNo = row.entity.ProjectNo;
            $scope.GenericStrength = row.entity.GenericStrength;
            $scope.DosageForm = row.entity.DosageName;

            $scope.QAControlNo = row.entity.QAControlNo;
            $scope.ItemTypeCode = row.entity.ItemTypeCode;
            $scope.ItemName = row.entity.ItemName;
            $scope.Result = row.entity.Result;
            $scope.QAShareDate = $filter('FullDateTime')(row.entity.QAShareDate);
            $scope.ItemTypeName = row.entity.ItemTypeName;
            $scope.ManufacturerName = row.entity.ManufacturerName;
            $scope.SupplierName = row.entity.SupplierName;
            $scope.LocalAgentName = row.entity.LocalAgentName;
            $scope.BatchNo = row.entity.BatchNo;

            $('#ProjectListModal').modal('hide');
        };

        //*****************************Saving Data*******************************//

        $scope.SaveData = function () {
            $scope.QAItemResultCheck = {};

            $scope.QAItemResultCheck.ResultCheckID = $scope.uiID;
            $scope.QAItemResultCheck.QAResult = $scope.QAResult;
            $scope.QAItemResultCheck.ResultShareDate = $scope.ResultShareDate;
            $scope.QAItemResultCheck.Remarks = $scope.Remarks;

            $scope.QAItemResultCheck.ProjectNo = $scope.ProjectNo;
            $scope.QAItemResultCheck.QAControlNo = $scope.QAControlNo;
            $scope.QAItemResultCheck.ItemTypeCode = $scope.ItemTypeCode;
            $scope.QAItemResultCheck.ItemName = $scope.ItemName;

            $http({
                method: "post",
                url: MyApp.rootPath + "QAResultCheck/InsertOrUpdateQAResult",
                datatype: "json",
                data: { QAItemResultCheck: $scope.QAItemResultCheck, formName: $scope.FormTitle, deptName: $scope.MenuName }
            }).then(function (response) {
                if (response.data.Status === "Yes") {
                    OperationMsg(response.data.Mode);
                    $scope.uiID = response.data.ID;
                    $scope.uiCode = response.data.Code;
                    $scope.btnSaveValue = "Update";
                    //$scope.isDisabled = true;
                } else {
                    toastr.error("Failed!");
                }
            });
        }

        //*****************************Loading QA Check List*******************************//

        $scope.GetQACheckList = function () {
            $http({
                method: "GET",
                url: MyApp.rootPath + "QAResultCheck/GetQACheckList"
            }).then(function (response) {
                if (response.data !== "" && response.data.length > 0) {
                    $('#CheckListModal').modal('show');
                    $scope.gridCheckListOptions.data = response.data;
                } else {
                    toastr.warning("No Data Found!");
                }
            },
                function () {
                    toastr.warning("Error Occurred");
                });
        };

        var columnCheckList = [
            { name: 'Department', displayName: "Department", width: "100" },
            { name: 'ProjectNo', displayName: "Project No", width: "120" },
            { name: 'GenericStrength', displayName: "Generic Strength", width: "220" },
            { name: 'DosageName', displayName: "Dosage Form", width: "150" },
            { name: 'QAControlNo', displayName: "QA Control No", width: "120" },
            { name: 'ItemTypeCode', visible: false },
            { name: 'ItemName', displayName: "Item Name", width: "180" },
            { name: 'Result', visible: false },
            { name: 'QAShareDate', visible: false },
            { name: 'ItemTypeName', displayName: "Item Type", width: "90" },
            { name: 'ManufacturerName', visible: false },
            { name: 'SupplierName', visible: false },
            { name: 'LocalAgentName', visible: false },
            { name: 'BatchNo', visible: false },

            { name: 'QAResult', visible: false },
            { name: 'ResultShareDate', visible: false },
            { name: 'ResultCheckID', visible: false },
            { name: 'Remarks', visible: false }
        ];

        $scope.gridCheckListOptions = {
            enableFiltering: true,
            enableSorting: true,
            enableColumnResizing: true,
            columnDefs: columnCheckList,
            rowTemplate: rowTemplateCheck()
        };

        function rowTemplateCheck() {
            return '<div ng-class="{ \'grey\':row.entity.ApprovedStatus!=undefiened }" ng-dblclick="grid.appScope.rowDblClickCompCheck(row)" >' +
                '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
        }

        $scope.rowDblClickCompCheck = function (row) {
            $scope.Reset();

            $scope.uiID = row.entity.ResultCheckID;
            $scope.ProjectNo = row.entity.ProjectNo;
            $scope.GenericStrength = row.entity.GenericStrength;
            $scope.DosageForm = row.entity.DosageName;

            $scope.QAControlNo = row.entity.QAControlNo;
            $scope.ItemTypeCode = row.entity.ItemTypeCode;
            $scope.ItemName = row.entity.ItemName;
            $scope.Result = row.entity.Result;
            $scope.QAShareDate = $filter('FullDateTime')(row.entity.QAShareDate);
            $scope.ItemTypeName = row.entity.ItemTypeName;
            $scope.ManufacturerName = row.entity.ManufacturerName;
            $scope.SupplierName = row.entity.SupplierName;
            $scope.LocalAgentName = row.entity.LocalAgentName;
            $scope.BatchNo = row.entity.BatchNo;

            $scope.QAResult = row.entity.QAResult;
            $scope.ResultShareDate = $filter('FullDateTime')(row.entity.ResultShareDate);
            $scope.Remarks = row.entity.Remarks;

            $scope.GetDocinfo(row.entity.ResultCheckID);
            $scope.btnSaveValue = "Update";
            $('#CheckListModal').modal('hide');
        };

        //*****************************Document Upload*******************************//

        var columnDocList = [
            { name: 'ID', displayName: "ID", visible: false },
            { name: 'PrNo', displayName: "Pr No", visible: false },
            { name: 'DocName', displayName: "Document Name", width: "450" },
            { name: 'FileName', displayName: "File Name", visible: false },
            { name: 'FilePath', displayName: "FilePath", visible: false },
            {
                name: 'DownloadAction ',
                enableFiltering: false,
                displayName: "Action",
                cellTemplate:
                    '<button class="btn btn-success btn-sm" ng-click="grid.appScope.downloadgridDocOptions(row)"><i class="fa fa-download"></i>&nbspDownload</button>',
                width: "200"
            },
            {
                name: 'ViewAction ',
                enableFiltering: false,
                displayName: "Action",
                cellTemplate:
                    '<button class="btn btn-primary btn-sm"" ng-click="grid.appScope.viewgridDocOptions(row)"><i class="fa fa-eye"></i>&nbspView</button>',
                width: "200"
            },
            {
                name: 'DeleteAction',
                enableFiltering: false,
                displayName: "Action",
                cellTemplate:
                    '<button class="btn btn-danger btn-sm" ng-click="grid.appScope.deletegridDocOptions(row)"><i class="fa fa-remove"></i>&nbspRemove</button>',
                width: "200"
            }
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
                '<a role="button" id="download_PDF" href="' +
                src +
                '" download="' +
                fileName[0] +
                '">Download</a>');
            $('#download_PDF')[0].click();
            $('#download_PDF').remove();
            win.document.write('<embed src="' + src + '" width="100%" height="100%">');
        }

        $scope.deletegridDocOptions = function (row) {
            var r = confirm("Do You want to Delete?");
            if (r) {
                var folderName = 'PurchaseReqTools';
                var fileName = row.entity.FileName;
                var id = row.entity.ID;
                var prNo = row.entity.PrNo;
                $http({
                    method: "POST",
                    url: MyApp.rootPath + "Home/DeleteDoc",
                    params: { FolderName: folderName, FileName: fileName, PrNo: prNo, ID: id }
                }).then(function (response) {
                    if (response.data.Message !== " ") {
                        toastr.success("Successfully Deleted!");
                        var index = $scope.gridDocOptions.data.indexOf(row.entity);
                        $scope.gridDocOptions.data.splice(index, 1);
                    } else {
                        toastr.warning("No Data Found!");
                    }
                },
                    function () {
                        toastr.warning("Error Occurred");
                    });
            }
        }

        $scope.UploadDocument = function (FolderName, MstrID) {
            if ($scope.uiID === "" || $scope.uiID == undefined || $scope.uiID == null) {
                toastr.warning("No Save Data Found");
            } else {
                var trackNo = $scope.uiID;

                var DocName = $("#DocName").val();

                if (DocName === null || DocName === "") {
                    toastr.warning("Please Enter File Name");
                    return false;
                }

                //var prNo = $("#" + MstrID).val();
                var prNo = $scope.ProjectNo;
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
                                    $scope.GetDocinfo(trackNo);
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
            }
        };

        $scope.GetDocinfo = function (trkNo) {
            $scope.gridDocOptions.data = [];
            $http({
                method: "POST",
                url: MyApp.rootPath + "Home/GetDocInfo",
                params: { PrNo: $scope.ProjectNo, FormName: "frmQACheckRM", TrackNo: trkNo }
            }).then(function (response) {
                if (response.data !== "") {
                    $scope.gridDocOptions.data = response.data;
                }
            },
                function () {
                    toastr.warning("Error Occurred");
                });
        }

        $scope.Reset = function () {
            $scope.uiID = "";
            $scope.ProjectNo = "";
            $scope.DosageForm = "";
            $scope.GenericStrength = "";

            $scope.QAControlNo = "";
            $scope.BatchNo = "";
            $scope.ItemName = "";
            $scope.ItemTypeName = "";
            $scope.ItemTypeCode = "";
            $scope.ManufacturerName = "";
            $scope.SupplierName = "";
            $scope.LocalAgentName = "";
            $scope.Result = "";
            $scope.QAShareDate = "";

            $scope.QAResult = "Satisfactory";
            $scope.ResultShareDate = "";
            $scope.Remarks = "";

            $scope.btnSaveValue = "Save";

            $scope.gridDocOptions.data = [];
            var fileElement = angular.element('#DocFile');
            angular.element(fileElement).val(null);
            $scope.DocName = "";
        };
    });