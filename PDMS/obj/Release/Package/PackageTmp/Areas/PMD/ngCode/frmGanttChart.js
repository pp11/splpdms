app.controller("GanttChartCtrl", function ($scope, $http, $filter) {
    $scope.EventPerm(52);
    $scope.isDisable = false;
    $scope.btnSaveValue = "Save";
    $scope.fieldsetHasError = '';
    $scope.GanttChartDate = $.datepicker.formatDate('dd/mm/yy', new Date());
    $scope.TentativeLaunchingDate = $.datepicker.formatDate('dd/mm/yy', new Date());
    var index = null;

    //*********Activity task******

    //window.alert($scope.frmGanttChart.$error.required);

    //frmGanttChart.$invalid

    $http({
        method: "GET",
        url: MyApp.rootPath + "ActivityTask/GetActivityList"
    }).then(function (response) {
        if (response.data != "") {
            //$('#AllProposalModal').modal('show');
            $scope.Activities = response.data;
        } else {
            //toastr.warning("No Data Found!");
        }
    },
        function () {
            toastr.warning("Error Occurred");
        });

    $scope.GetTaskList = function () {
        //var ActivityId = $scope.frmGanttChart.ActivityTask.ActivityID;
        //alert(ActivityId);

        $http({
            method: "POST",
            url: MyApp.rootPath + "ActivityTask/GetTaskList",
            data: { ActivityID: $scope.frmActivityWiseTaskModal.ActivityTask.ActivityID }
        }).then(function (response) {
            $scope.Tasks = [];
            $scope.frmActivityWiseTaskModal.TaskNameModal = undefined;
            if (response.data != "") {
                //$('#AllProposalModal').modal('show');

                $scope.Tasks = response.data;
            } else {
                // toastr.warning("No Data Found!");
            }
        },
            function () {
                toastr.warning("Error Occurred");
            });
    }

    //*******Project List Detail************

    $scope.GetProjectList = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "PMD/GanttChart/GetProjectList"
        }).then(function (response) {
            if (response.data.length > 0) {
                $('#AllProposalModal').modal('show');

                $scope.gridAllProposalOptions.data = response.data;
            } else {
                toastr.warning("No Data Found!");
            }
        },
            function () {
                toastr.warning("Error Occurred");
            });
    }
    //*******Gantt Chart Detail************

    $scope.GetGanttChartList = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "PMD/GanttChart/GetGanttChartList"
        }).then(function (response) {
            if (response.data.data.length > 0) {
                $('#GanttChartModal').modal('show');
                $scope.gridGanttChartOptions.data = response.data.data;
                $scope.DepartmentCode = response.data.departmentCode;
            } else {
                toastr.warning("No Data Found!");
            }
        },
            function (response) {
                toastr.warning("Error Occurred");
            });
    }

    //***********Activity Wise Task grid*********************
    var columnActivityWiseTask = [

        //{ name: 'MfrID', displayName: "MfrID", width: "30%" },
        { name: 'ActivityID', displayName: "ActivityTaskID", visible: false },
        { name: 'ActivityName', displayName: "Activity Name", width: "300" },
        { name: 'ActivityTaskID', displayName: "ActivityTaskID", visible: false },
        { name: 'TaskName', displayName: "Task Name", width: "300" },
        { name: 'StartDate', displayName: "Start Date", width: "120" },
        { name: 'EndDate', displayName: "End Date", width: "120" },
        { name: 'Remarks', displayName: "Remarks", width: "120" },
        { name: 'EnteredDate', displayName: "Entered Date", visible: false },

        {
            name: 'Action ', enableFiltering: false, enableSorting: false, width: "100",
            cellTemplate: '<div style="text-align:center;position: relative;width:100%;padding:2px 2px 2px 6px;"><button  class="btn btn-success btn-sm" ng-click="grid.appScope.editGridActivityWiseTaskOptionsRow(row)"><i class="fa fa-edit"></i>&nbspEdit</button></div>'
        },
        {
            name: 'Action', enableFiltering: false, enableSorting: false, width: "100",
            cellTemplate: '<div style="text-align:center;position: relative;width:100%;padding:2px 2px 2px 6px;"><button  class="btn btn-danger btn-sm" ng-click="grid.appScope.deleteGridActivityWiseTaskOptionsRow(row)"><i class="fa fa-remove"></i>&nbspRemove</button></div>'
        }

    ];

    $scope.gridActivityWiseTaskOptions = {
        enableFiltering: true,
        enableSorting: true,
        enableColumnResizing: true,
        columnDefs: columnActivityWiseTask
        //rowTemplate: rowActivityTemplate()
    };

    //function rowActivityTemplate() {
    //    return '<div  ng-dblclick="grid.appScope.rowDblClickComp(row)" >' +
    //        '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    //}
    //$scope.rowDblClickComp = function (row) {
    //    $scope.ProposalNo = row.entity.ProposalNo;
    //    $scope.GenericStrength = row.entity.GenericStrength;
    //    $scope.DosageName = row.entity.DosageName;
    //    $scope.uiID = row.entity.MfrID;
    //    $scope.uiCode = row.entity.MfrNo;
    //    $scope.Status = row.entity.MfrStatus;
    //    $scope.SplAvailableDosage = row.entity.SplAvailableDosage;
    //    $scope.RecommandedDosage = row.entity.RecommandedDosage;

    //    $scope.ImpactOnExistingProduct = row.entity.ImpactOnExistingProduct;
    //    $scope.ClinicalAdvantage = row.entity.ClinicalAdvantage;
    //    $scope.PreparedByComments = row.entity.PreparedByComments;
    //    $scope.Remarks = row.entity.Remarks;
    //    $scope.PreparedBy = row.entity.PreparedBy;
    //    $scope.PreparedDate = $filter('FullDateTime')(row.entity.PreparedDate);
    //    if (row.entity.PmdApprovedBy != undefined) {
    //        $scope.ApprovalStatus = row.entity.PmdApprovalStatus;
    //        $scope.GanttChartDate = $filter('FullDateTime')(row.entity.PmdApprovedDate);
    //        $scope.Comments = row.entity.PmdComments;
    //    } else if (row.entity.MarketingApprovedBy != undefined) {
    //        $scope.ApprovalStatus = row.entity.MartketingApprovalStatus;
    //        $scope.GanttChartDate = $filter('FullDateTime')(row.entity.MarketingApprovedDate);
    //        $scope.Comments = row.entity.MarketingComments;
    //    }

    //    $('#AllProposalModal').modal('hide');
    //}

    $scope.showPopUpActivityWiseTaskOptions = function () {
        $scope.frmActivityWiseTaskModal.ActivityTask = undefined;
        $scope.frmActivityWiseTaskModal.TaskNameModal = undefined;
        $scope.StartTimeModal = "";
        $scope.EndTimeModal = "";
        $scope.RemarksModal = "";
        index = null;

        $('#ActivityWiseTaskModal').modal('show');
    };

    $scope.addItemActivityWiseTaskOptions = function () {
        if (!CompareDate($scope.StartTimeModal, $scope.EndTimeModal, "onlygreater")) {
            return false;
        }
        if (index != null) {
            $scope.gridActivityWiseTaskOptions.data.splice(index, 1);
        }
        var itemActivityWiseTaskData = $scope.gridActivityWiseTaskOptions.data;
        if (itemActivityWiseTaskData.length > 0) {
            for (var i = itemActivityWiseTaskData.length - 1; i >= 0; i--) {
                if ((itemActivityWiseTaskData[i].ActivityID == $scope.frmActivityWiseTaskModal.ActivityTask.ActivityID) && (itemActivityWiseTaskData[i].ActivityTaskID == $scope.frmActivityWiseTaskModal.TaskNameModal.ActivityTaskID)) {
                    //isValid = false;
                    toastr.warning("Activity Task Can not be duplicated");
                    return false;
                }
            }
        }
        $scope.gridActivityWiseTaskOptions.data.push({
            ActivityID: $scope.frmActivityWiseTaskModal.ActivityTask.ActivityID,
            ActivityName: $scope.frmActivityWiseTaskModal.ActivityTask.ActivityName,
            ActivityTaskID: $scope.frmActivityWiseTaskModal.TaskNameModal.ActivityTaskID,
            TaskName: $scope.frmActivityWiseTaskModal.TaskNameModal.TaskName,
            StartDate: $scope.StartTimeModal, EndDate: $scope.EndTimeModal,
            EnteredDate: $scope.EnteredDateModal,
            Remarks:$scope.RemarksModal
        });
        $scope.fieldsetHasError = '';
        $scope.frmActivityWiseTaskModal.ActivityTask = undefined;
        $scope.frmActivityWiseTaskModal.TaskNameModal = undefined;
        $scope.StartTimeModal = "";
        $scope.EndTimeModal = "";
        $scope.EnteredDateModal = "";
        $scope.RemarksModal = "";
        index = null;

        $('#ActivityWiseTaskModal').modal('hide');
    };

    $scope.editGridActivityWiseTaskOptionsRow = function (row) {
        $('#ActivityWiseTaskModal').modal('show');
        $scope.frmActivityWiseTaskModal.ActivityTask = row.entity;
        //$scope.frmActivityWiseTaskModal.ActivityTask = row.entity.ActivityName;
        $scope.frmActivityWiseTaskModal.TaskNameModal = row.entity;
        $scope.StartTimeModal = row.entity.StartDate;
        $scope.EndTimeModal = row.entity.EndDate;
        $scope.EnteredDateModal = row.entity.EnteredDate;
        $scope.RemarksModal = row.entity.Remarks;
        //$scope.frmExistProduct.ExistCompanyModal = row.entity;
        index = $scope.gridActivityWiseTaskOptions.data.indexOf(row.entity);
        // $scope.gridActivityWiseTaskOptions.data.splice(index, 1);
    };
    $scope.deleteGridActivityWiseTaskOptionsRow = function (row) {
        index = $scope.gridActivityWiseTaskOptions.data.indexOf(row.entity);
        $scope.gridActivityWiseTaskOptions.data.splice(index, 1);
    };

    //***********all proposal grid*********************
    var columnAllProposalList = [

        { name: 'GanttChartMstID', displayName: "GanttChartMstID", visible: false },
        { name: 'ProjectNo', displayName: "Project No", width: "120" },

        { name: 'GenericStrength', displayName: "Generic & Strength", width: "450" },
        { name: 'DosageName', displayName: "Dosage Form", width: "300" },

        { name: 'NarcoticStatus', displayName: "NarcoticStatus", visible: false },
        // { name: 'NarcoticStatus', displayName: "NarcoticStatus", visible: false },
        { name: 'RmProcurement', displayName: "RmProcurement", cellFilter: "FullDateTime", visible: false },
        { name: 'Specification', displayName: "Specification", cellFilter: "FullDateTime", visible: false },
        { name: 'TentativeLaunchingDate', displayName: "TentativeLaunchingDate", cellFilter: "FullDateTime", visible: false },
        { name: 'Remarks', displayName: "Remarks", visible: false },
        { name: 'PreparedBy', displayName: "PreparedByComments", visible: false },
        { name: 'ProposalDate', displayName: "Remarks", cellFilter: "FullDateTime", visible: false }

    ];

    $scope.gridAllProposalOptions = {
        enableFiltering: true,
        enableSorting: true,
        enableColumnResizing: true,
        paginationPageSizes: [8, 16, 24],
        paginationPageSize: 8,
        columnDefs: columnAllProposalList,
        rowTemplate: rowTemplate()
    };

    function rowTemplate() {
        return '<div  ng-dblclick="grid.appScope.rowDblClickComp(row)" >' +
            '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    }
    $scope.rowDblClickComp = function (row) {
        $scope.Reset();
        $scope.ProjectNo = row.entity.ProjectNo;
        $scope.GenericStrength = row.entity.GenericStrength;
        $scope.DosageName = row.entity.DosageName;
        if (row.entity.GanttChartMstID != undefined) {
            $scope.uiID = row.entity.GanttChartMstID;
            $scope.NarcoticStatus = row.entity.NarcoticStatus;
            $scope.FacilityRequirement = row.entity.FacilityRequirement;
            $scope.RmProcurement = row.entity.RmProcurement;
            $scope.Specification = row.entity.Specification;
            $scope.TentativeLaunchingDate = row.entity.TentativeLaunchingDate;
            $scope.Remarks = row.entity.Remarks;
        }

        $scope.uiCode = row.entity.MfrNo;
        //$scope.btnSaveValue = "Update";
        ;
        $scope.PreparedBy = row.entity.PreparedBy;
        $scope.PreparedDate = $filter('FullDateTime')(row.entity.ProposalDate);

        $('#AllProposalModal').modal('hide');
    }

    //***********GanttChart grid*********************
    var columnGanttChartList = [

        { name: 'GanttChartMstID', displayName: "GanttChartMstID", visible: false },
        { name: 'ProjectNo', displayName: "Project No", width: "100" },

        { name: 'GenericStrength', displayName: "Generic & Strength", width: "300" },
        { name: 'DosageName', displayName: "Dosage Form", width: "250" },

        { name: 'NarcoticStatus', displayName: "NarcoticStatus", visible: false },
        //{ name: 'NarcoticStatus', displayName: "NarcoticStatus", visible: false },
        { name: 'RmProcurement', displayName: "RmProcurement", cellFilter: "FullDateTime", visible: false },
        { name: 'Specification', displayName: "Specification", cellFilter: "FullDateTime", visible: false },
        { name: 'TentativeLaunchingDate', displayName: "TentativeLaunchingDate", cellFilter: "FullDateTime", visible: false },
        { name: 'Remarks', displayName: "Remarks", visible: false },
        { name: 'PreparedBy', displayName: "PreparedByComments", visible: false },
        { name: 'ProposalDate', displayName: "Remarks", visible: false },
        { name: 'ApprovalStatus', displayName: "Approval Status", width: "200" },
        //{ name: 'ApprovalDate', displayName: "Approval Date", cellFilter: "FullDateTime", width: "100" }

    ];

    $scope.gridGanttChartOptions = {
        enableFiltering: true,
        enableSorting: true,
        enableColumnResizing: true,
        paginationPageSizes: [8, 16, 24],
        paginationPageSize: 8,
        columnDefs: columnGanttChartList,
        rowTemplate: rowGanttChartTemplate()
    };

    function rowGanttChartTemplate() {
        return '<div  ng-dblclick="grid.appScope.rowGanttChartDblClickComp(row)" >' +
            '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    }
    $scope.rowGanttChartDblClickComp = function (row) {
        $scope.uiID = "";
        $scope.ProjectNo = "";
        $scope.NarcoticStatus = "";
        $scope.FacilityRequirement = "";
        $scope.RmProcurement = "";
        $scope.Specification = "";
        $scope.GenericStrength = "";
        $scope.DosageName = "";
        $scope.Remarks = "";
        $scope.PreparedDate = "";
        $scope.PreparedBy = "";
        $scope.TentativeLaunchingDate = $.datepicker.formatDate('dd/mm/yy', new Date());
        $scope.gridActivityWiseTaskOptions.data = [];
        $scope.gridDocOptions.data = [];
        var fileElement = angular.element('#DocFile');
        angular.element(fileElement).val(null);
        $scope.DocName = "";
        $scope.GanttChartDate = $.datepicker.formatDate('dd/mm/yy', new Date());

        $scope.isDisable = false;
        $scope.btnSaveValue = "Save";
        $scope.fieldsetHasError = '';

        $scope.ProjectNo = row.entity.ProjectNo;
        $scope.GenericStrength = row.entity.GenericStrength;
        $scope.DosageName = row.entity.DosageName;
        if (row.entity.GanttChartMstID != undefined) {
            $scope.uiID = row.entity.GanttChartMstID;
            $scope.NarcoticStatus = row.entity.NarcoticStatus;
            $scope.FacilityRequirement = row.entity.FacilityRequirement;
            $scope.RmProcurement = row.entity.RmProcurement;
            $scope.Specification = row.entity.Specification;
            $scope.TentativeLaunchingDate = row.entity.TentativeLaunchingDate;
            $scope.Remarks = row.entity.Remarks;

            $http({
                method: "POST",
                url: MyApp.rootPath + "PMD/GanttChart/GetActivityListByMstID",
                data: { GanttChartMstID: $scope.uiID }
            }).then(function (response) {
                if (response.data != "") {
                    //$('#GanttChartModal').modal('hide');
                    $scope.gridActivityWiseTaskOptions.data = response.data;
                }
                //else {
                //    //toastr.warning("No Data Found!");
                //}
            },
                function () {
                    toastr.warning("Error Occurred");
                });

            $scope.GetDocinfo($scope.uiID + "_" + $scope.DepartmentCode);

            //if (row.entity.ApprovalStatus === ""
            //    || row.entity.ApprovalStatus === undefined
            //    || row.entity.ApprovalStatus === null
            //    || row.entity.ApprovalStatus === "NotApproved"
            //    || row.entity.ApprovalStatus === "OnHold") {
            //    $scope.isDisable = false;
            //    $scope.btnSaveValue = "Update";
            //} else {
            $scope.isDisable = false;
            $scope.btnSaveValue = "Save";
            //}
        }

        //$scope.uiCode = row.entity.MfrNo;
        //$scope.btnSaveValue = "Update";

        $scope.PreparedBy = row.entity.PreparedBy;
        $scope.PreparedDate = $filter('FullDateTime')(row.entity.ProposalDate);

        $('#GanttChartModal').modal('hide');
    }
    //********Doc Upload**************************
    var columnDocList = [

        { name: 'ID', displayName: "ID", visible: false },

        { name: 'PrNo', displayName: "Pr No", visible: false },
        { name: 'DocName', displayName: "Document Name", width: "450" },

        { name: 'FileName', displayName: "File Name", visible: false },
        { name: 'FilePath', displayName: "FilePath", visible: false },
        { name: ' DownloadAction ', enableFiltering: false, displayName: "Action", cellTemplate: '<button class="btn btn-success btn-sm" ng-click="grid.appScope.downloadgridDocOptions(row)"><i class="fa fa-download"></i>&nbspDownload</button>', width: "200" },
        { name: ' viewAction ', enableFiltering: false, displayName: "Action", cellTemplate: '<button class="btn btn-primary btn-sm"" ng-click="grid.appScope.viewgridDocOptions(row)"><i class="fa fa-eye"></i>&nbspView</button>', width: "200" },
        {
            name: 'DeleteAction', enableFiltering: false, displayName: "Action",
            cellTemplate: '<button class="btn btn-danger btn-sm" ng-click="grid.appScope.deletegridDocOptions(row)"><i class="fa fa-remove"></i>&nbspRemove</button>', width: "200"
        }
        //{ name: 'Download Action ', cellTemplate: '<button class="btn primary" ng-click="grid.appScope.downloadgridDocOptions(row)">Download</button>', Width: "20%" },
        //{ name: 'View Action ', cellTemplate: '<button class="btn primary" ng-click="grid.appScope.viewgridDocOptions(row)">View</button>', Width: "20%" },
        //{
        //    name: 'Delete Action',
        //    cellTemplate: '<button class="btn primary" ng-click="grid.appScope.deletegridDocOptions(row)">Delete</button>', Width: "20%"
        //}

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
        //win.document.write('<iframe width="560" height="315" src="//www.youtube.com/embed/mTWfqi3-3qU" frameborder="0" allowfullscreen></iframe>')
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

        //var win = window.open();
        //win.document.write('<iframe width="560" height="315" src="//www.youtube.com/embed/mTWfqi3-3qU" frameborder="0" allowfullscreen></iframe>')
        win.document.write('<embed src="' + src + '" width="100%" height="100%">');
    }
    $scope.deletegridDocOptions = function (row) {
        var r = confirm("Do You want to Delete?");
        if (r) {
            var FolderName = 'GanttChart';
            var FileName = row.entity.FileName;
            var ID = row.entity.ID;
            var ProposalNo = row.entity.PrNo;
            $http({
                method: "POST",
                url: MyApp.rootPath + "Home/DeleteDoc",
                params: { FolderName: FolderName, FileName: FileName, ID: ID, PrNo: ProposalNo }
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
        if ($scope.DepartmentCode === "" || $scope.DepartmentCode === null) {
            toastr.warning("Upload File: No Saved Data Found!");
            return false;
        } else {
            trackNo = $scope.uiID + "_" + $scope.DepartmentCode;
        }
        var DocName = $("#DocName").val();
        if (DocName == null || DocName === "") {
            toastr.warning("Please Enter File Name");
            return false;
        }
        var prNo = $("#" + PrNoTxtFldId).val();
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
        //var myID = 3; //uncomment this to make sure the ajax URL works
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
                        if (resposnse.Message == "done") {
                            $scope.GetDocinfo($scope.uiID + "_" + $scope.DepartmentCode);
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
            params: { PrNo: $scope.ProjectNo, FormName: "frmGanttChart", TrackNo: TrackNo }
        }).then(function (response) {
            if (response.data != "") {
                //$('#TSDProjectWiseVendorInfoModal').modal('show');
                $scope.gridDocOptions.data = response.data;
            } else {
                //toastr.warning("No Data Found!");
            }
        }, function () {
            toastr.warning("Error Occurred");
        });
    }

    //******** Save Data***********************

    $scope.SaveData = function () {
        //alert($scope.EndDate);
        var trackNo = '';
        //if ($scope.uiID == undefined) {
        //    trackNo = $scope.DocTrackNo;
        //} else {
        //    trackNo = $scope.uiID;
        //}
        $scope.GanttChartDB = {};
        $scope.GanttChartDB.GanttChartMstID = $scope.uiID;
        $scope.GanttChartDB.Department = $scope.frmGanttChart.Department;
        $scope.GanttChartDB.ProjectNo = $scope.ProjectNo;
        $scope.GanttChartDB.NarcoticStatus = $scope.NarcoticStatus;
        $scope.GanttChartDB.FacilityRequirement = $scope.FacilityRequirement;
        $scope.GanttChartDB.RmProcurement = $scope.RmProcurement;
        $scope.GanttChartDB.Specification = $scope.Specification;
        $scope.GanttChartDB.TentativeLaunchingDate = $scope.TentativeLaunchingDate;
        $scope.GanttChartDB.Remarks = $scope.Remarks;
        var activityWiseTaskData = $scope.gridActivityWiseTaskOptions.data;
        if (activityWiseTaskData.length > 0) {
            $scope.fieldsetHasError = '';
        } else {
            toastr.warning("Enter your value according to the field!");
            $scope.fieldsetHasError = 'fieldsetHasError';
            return false;
        }

        $http({
            method: "post",
            url: MyApp.rootPath + "PMD/GanttChart/InsertOrUpdateGanttChartMST",
            datatype: "json",
            //data: { proposalMst: $scope.SaveDb, proposalMarketBdDtl: existingProductData, proposalReferenceDtl: referenceProductData }
            data: { ganttChartMStDb: $scope.GanttChartDB, activityWiseTaskDB: activityWiseTaskData, formName: $scope.FormTitle, deptName: $scope.MenuName }
        }).then(function (response) {
            if (response.data.Status == "Yes") {
                OperationMsg(response.data.Mode);
                //$scope.uiCode = response.data.Code;
                // $scope.uiID = response.data.ID;
                $scope.DepartmentCode = response.data.Code;
                $scope.btnSaveValue = "Update";
                //$scope.isDisabled = true;
            } else {
                toastr.error("Failed!");
            }
        });
    };

    $scope.Reset = function () {
        //alert($scope.EndDate);

        //$scope.DocTrackNo = "";
        $scope.uiID = "";
        $scope.DepartmentCode = "";
        $scope.ProjectNo = "";
        $scope.NarcoticStatus = "";
        $scope.FacilityRequirement = "";
        $scope.RmProcurement = "";
        $scope.Specification = "";
        $scope.GenericStrength = "";
        $scope.DosageName = "";
        $scope.Remarks = "";
        $scope.PreparedDate = "";
        $scope.PreparedBy = "";
        $scope.TentativeLaunchingDate = $.datepicker.formatDate('dd/mm/yy', new Date());
        $scope.gridActivityWiseTaskOptions.data = [];
        $scope.gridDocOptions.data = [];
        var fileElement = angular.element('#DocFile');
        angular.element(fileElement).val(null);
        $scope.DocName = "";
        $scope.GanttChartDate = $.datepicker.formatDate('dd/mm/yy', new Date());

        $scope.isDisable = false;
        $scope.btnSaveValue = "Save";
        $scope.fieldsetHasError = '';
    };
});