<?php
use yii\helpers\Html;
use yii\widgets\ActiveForm;
use yii\bootstrap5\Alert;

$this->title = 'DTIC-USFX - Buscar Curso';
$this->params['breadcrumbs'][] = $this->title;
?>

<style>
    body { background: #f8f9fa; }
    .site-index { padding: 30px; max-width: 1000px; margin: 0 auto; }
    h1, h3 { text-align: center; font-weight: bold; color: #2c3e50; }
    .search-box { 
        background: white; 
        padding: 30px; 
        border-radius: 12px; 
        box-shadow: 0px 4px 12px rgba(0,0,0,0.1); 
        margin-bottom: 20px; 
    }
    .course-card {
        background: white;
        padding: 20px;
        border-radius: 12px;
        box-shadow: 0px 2px 8px rgba(0,0,0,0.1);
        margin-top: 20px;
    }
    .course-image {
        max-width: 100%;
        height: 150px;
        object-fit: cover;
        border-radius: 8px;
    }
    .btn { 
        border-radius: 8px; 
        font-weight: bold; 
        padding: 10px 20px; 
    }
    .form-control {
        border-radius: 8px;
        padding: 12px;
        border: 2px solid #e9ecef;
    }
</style>

<div class="site-index">
    <h1>DTIC-USFX</h1>
    <h3>🔍 Buscar Curso Moodle</h3>
    

    <?php if (Yii::$app->session->hasFlash('success')): ?>
        <div class="alert alert-success"><?= Yii::$app->session->getFlash('success') ?></div>
    <?php endif; ?>
    
    <?php if (Yii::$app->session->hasFlash('error')): ?>
        <div class="alert alert-danger"><?= Yii::$app->session->getFlash('error') ?></div>
    <?php endif; ?>
    

    <div class="search-box">
        <?php $form = ActiveForm::begin([
            'id' => 'search-form',
            'action' => ['site/search-course'],
            'method' => 'post',
            'fieldConfig' => [
                'template' => "{label}\n{input}\n{error}",
                'labelOptions' => ['class' => 'form-label'],
            ],
        ]); ?>
        
        <div class="row mb-3">
            <div class="col-md-6">
                <?= Html::a('📋 Listar Cursos', ['site/list-courses'], [
                    'class' => 'btn btn-info btn-block',
                    'style' => 'height: 48px;'
                ]) ?>
            </div>
            <div class="col-md-6">
                <?= Html::a('🔄 Actualizar Datos', ['site/update-data'], [
                    'class' => 'btn btn-secondary btn-block',
                    'style' => 'height: 48px;'
                ]) ?>
            </div>
        </div>
        
        <div class="row">
            <div class="col-md-8">
                <?php if (isset($coursesList) && !empty($coursesList)): ?>
                    <?= $form->field($model, 'idnumber')
                        ->dropDownList(
                            \yii\helpers\ArrayHelper::map($coursesList, 'idnumber', function($course) {
                                return $course['idnumber'] . ' - ' . $course['fullname'];
                            }),
                            [
                                'prompt' => 'Selecciona un curso de la lista...',
                                'class' => 'form-control'
                            ]
                        )
                        ->label('Seleccionar Curso') ?>
                <?php else: ?>
                    <?= $form->field($model, 'idnumber')
                        ->textInput([
                            'placeholder' => 'Ingresa el ID Number del curso...',
                            'class' => 'form-control'
                        ])
                        ->label('ID Number del Curso') ?>
                <?php endif; ?>
            </div>
            <div class="col-md-4">
                <div style="margin-top: 25px;">
                    <?= Html::submitButton('🔍 Buscar Curso', [
                        'class' => 'btn btn-primary btn-block',
                        'style' => 'height: 48px;'
                    ]) ?>
                </div>
            </div>
        </div>
        
        <?php ActiveForm::end(); ?>
    </div>


    <?php if (isset($coursesList)): ?>
        <div class="course-card">
            <div class="alert alert-info">
                <h4>📋 Lista de Cursos Disponibles</h4>
                <p>Se encontraron <strong><?= count($coursesList) ?></strong> cursos con ID Number.</p>
            </div>
            
            <?php if (!empty($coursesList)): ?>
                <div class="table-responsive">
                    <table class="table table-striped table-bordered">
                        <thead>
                            <tr>
                                <th>ID Number</th>
                                <th>Nombre Completo</th>
                                <th>Nombre Corto</th>
                                <th>ID Moodle</th>
                            </tr>
                        </thead>
                        <tbody>
                            <?php foreach ($coursesList as $course): ?>
                                <tr>
                                    <td><strong><?= Html::encode($course['idnumber']) ?></strong></td>
                                    <td><?= Html::encode($course['fullname']) ?></td>
                                    <td><?= Html::encode($course['shortname']) ?></td>
                                    <td><?= $course['id'] ?></td>
                                </tr>
                            <?php endforeach; ?>
                        </tbody>
                    </table>
                </div>
            <?php else: ?>
                <p class="text-muted">No se encontraron cursos con ID Number.</p>
            <?php endif; ?>
        </div>
    <?php endif; ?>


    <?php if (isset($courseResult) && $courseResult['success']): ?>
    <div class="text-center mt-4">
        <?= Html::beginForm(['site/update-grades'], 'post', [
            'id' => 'update-grades-form',
            'style' => 'display: inline;'
        ]) ?>
            <?= Html::hiddenInput('courseId', $courseResult['course']['id']) ?>
            <?= Html::hiddenInput('idNumber', $courseResult['course']['idnumber']) ?>
            <?= Html::submitButton('Actualizar Notas', [
                'id' => 'update-grades-btn',
                'class' => 'btn btn-warning btn-lg',
                'data' => [
                    'confirm' => '¿Estás seguro de actualizar las notas para el curso: ' . $courseResult['course']['fullname'] . '?',
                    'loading-text' => '<span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span> Procesando...'
                ]
            ]) ?>
        <?= Html::endForm() ?>
    </div>

    <?php

    $this->registerJs(<<<JS
    $(document).ready(function() {
        $('#update-grades-form').on('submit', function() {
            var btn = $('#update-grades-btn');
            var originalText = btn.html();
            var loadingText = btn.data('loading-text');
            

            btn.prop('disabled', true);
            btn.html(loadingText);
            
            btn.data('original-text', originalText);
            

            return true;
        });
        
        $(document).on('ajaxComplete', function() {
            var btn = $('#update-grades-btn');
            if (btn.prop('disabled')) {
                var originalText = btn.data('original-text');
                btn.prop('disabled', false);
                btn.html(originalText);
            }
        });
    });
    JS
    );
    ?>
    <?php endif; ?>


</div>