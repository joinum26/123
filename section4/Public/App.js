let taskModule = angular.module('taskApp', []);

taskModule.controller('taskCtrl', ($scope, $http) => {

    $scope.tasks = [];
    $scope.newTask = {};
    $scope.msg = "";

    $scope.currentPage = 1;


    $scope.readTask = () => {
        $http.get('/api/taskdata').then((res) => {
            $scope.tasks = res.data;
        });
    };

    $scope.readTask();

    $scope.addNewTask = (task) => {
        $http.post('/api/addtask', task).then((res) => {
            $scope.msg = res.data.message;
            $scope.newTask = {};
            $scope.readTask();
        });
    };

  
    $scope.deleteTask = (id) => {
        $http.delete('/api/deletetask/' + id).then((res) => {
            $scope.msg = res.data.message;
            $scope.readTask();
        });
    };

  
    $scope.updateStatus = (task) => {
        let next = "";

        if (task.status === "Started") next = "In Progress";
        else if (task.status === "In Progress") next = "Completed";
        else next = "Completed";

        $http.put('/api/updatetask/' + task.taskId, { status: next })
            .then((res) => {
                $scope.msg = res.data.message;
                $scope.readTask();
            });
    };

  
    $scope.nextPage = () => {
        if ($scope.currentPage * 5 < $scope.tasks.length) {
            $scope.currentPage++;
        }
    };

    $scope.prevPage = () => {
        if ($scope.currentPage > 1) {
            $scope.currentPage--;
        }
    };
});